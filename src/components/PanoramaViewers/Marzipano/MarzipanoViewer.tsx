import React, { useEffect, useRef, useState } from 'react';
// @ts-ignore - Marzipano doesn't have TypeScript definitions
import * as Marzipano from 'marzipano';
import { PanoramaViewerProps } from '../../../types';
import { LoadingSpinner } from '../../UI';

const MarzipanoViewer: React.FC<PanoramaViewerProps> = ({
  panorama,
  onMarkerClick,
  onViewChange,
  onLoadComplete,
  onError,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<any>(null);
  const sceneRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    try {
      // Initialize viewer
      const viewer = new Marzipano.Viewer(containerRef.current, {
        controls: {
          mouseViewMode: 'drag',
        },
        stageType: 'webgl',
      });

      viewerRef.current = viewer;

      // Create geometry and view with proper dimensions
      const geometry = new Marzipano.EquirectGeometry([
        { width: 4096, height: 2048 },
        { width: 2048, height: 1024 },
        { width: 1024, height: 512 },
        { width: 512, height: 256 }
      ]);
      
      const limiter = Marzipano.RectilinearView.limit.traditional(
        2048,
        60 * Math.PI / 180,
        120 * Math.PI / 180
      );
      
      const view = new Marzipano.RectilinearView(
        panorama.initialView ? {
          yaw: panorama.initialView.yaw * Math.PI / 180,
          pitch: panorama.initialView.pitch * Math.PI / 180,
          fov: panorama.initialView.fov * Math.PI / 180,
        } : {
          yaw: 0,
          pitch: 0,
          fov: 90 * Math.PI / 180
        },
        limiter
      );

      // Create source
      const source = Marzipano.ImageUrlSource.fromString(panorama.imageUrl);

      // Create scene
      const scene = viewer.createScene({
        source: source,
        geometry: geometry,
        view: view,
        pinFirstLevel: true,
      });

      sceneRef.current = scene;

      // Add hotspots
      panorama.markers.forEach((marker) => {
        const hotspotElement = createHotspotElement(marker);
        scene.hotspotContainer().createHotspot(
          hotspotElement,
          {
            yaw: marker.position.x,
            pitch: marker.position.y,
          }
        );

        hotspotElement.addEventListener('click', () => {
          if (onMarkerClick) {
            onMarkerClick(marker);
          }
          if (marker.targetPanoramaId) {
            console.log('Navigate to panorama:', marker.targetPanoramaId);
          }
        });
      });

      // Event listeners
      scene.addEventListener('viewChange', () => {
        if (onViewChange) {
          const viewParams = view.parameters();
          onViewChange({
            pitch: viewParams.pitch,
            yaw: viewParams.yaw,
            fov: viewParams.fov * 180 / Math.PI,
          });
        }
      });

      // Switch to scene
      scene.switchTo().then(() => {
        setIsLoading(false);
        if (onLoadComplete) {
          onLoadComplete();
        }
      }).catch((err: any) => {
        setError('Failed to load panorama');
        setIsLoading(false);
        if (onError) {
          onError(new Error(err?.message || 'Failed to load panorama'));
        }
      });

      // Handle resize
      const handleResize = () => {
        if (viewerRef.current) {
          viewerRef.current.updateSize();
        }
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        if (viewerRef.current) {
          viewerRef.current.destroy();
        }
      };
    } catch (err) {
      setError('Failed to initialize panorama viewer');
      setIsLoading(false);
      if (onError && err instanceof Error) {
        onError(err);
      }
    }
  }, [panorama, onMarkerClick, onViewChange, onLoadComplete, onError]);

  const createHotspotElement = (marker: any) => {
    const element = document.createElement('div');
    element.className = `marzipano-hotspot marzipano-hotspot--${marker.type}`;
    
    element.innerHTML = `
      <div class="hotspot-icon">
        ${getMarkerIcon(marker.type)}
      </div>
      <div class="hotspot-tooltip">
        <div class="tooltip-content">
          <h3>${marker.title}</h3>
          <p>${marker.description}</p>
          ${marker.infoContent ? `
            <div class="info-content">
              <h4>${marker.infoContent.title}</h4>
              <p>${marker.infoContent.description}</p>
              ${marker.infoContent.images ? 
                marker.infoContent.images.map((img: string) => 
                  `<img src="${img}" alt="${marker.infoContent.title}" class="info-image" />`
                ).join('') : ''
              }
            </div>
          ` : ''}
        </div>
      </div>
    `;

    return element;
  };

  const getMarkerIcon = (type: string): string => {
    switch (type) {
      case 'navigation':
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L15.09 8.26L22 9L17 14.74L18.18 21.02L12 17.77L5.82 21.02L7 14.74L2 9L8.91 8.26L12 2Z"/>
        </svg>`;
      case 'information':
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="16" x2="12" y2="12"/>
          <line x1="12" y1="8" x2="12.01" y2="8"/>
        </svg>`;
      case 'feature':
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <polyline points="9,11 12,14 22,4"/>
          <path d="m21,3-6.5,18a.55.55,0,0,1-1,0l-3.17-5.2L4.24,12.74a.55.55,0,0,1,0-1L21,3Z"/>
        </svg>`;
      default:
        return `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="8"/>
        </svg>`;
    }
  };

  if (error) {
    return (
      <div className={`marzipano-viewer error ${className}`} style={style}>
        <div className="error-message">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`marzipano-viewer ${className}`} style={style}>
      <div 
        ref={containerRef} 
        className="marzipano-container" 
        style={{ 
          width: '100%', 
          height: '100%',
          position: 'relative',
          overflow: 'hidden'
        }} 
      />
      {isLoading && (
        <div className="marzipano-loading" style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10
        }}>
          <LoadingSpinner size="lg" text="Loading panorama..." />
        </div>
      )}
    </div>
  );
};

export default MarzipanoViewer;
