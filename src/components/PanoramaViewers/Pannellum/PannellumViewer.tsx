import React, { useEffect, useRef, useState } from 'react';
import { PanoramaViewerProps } from '../../../types';
import { LoadingSpinner } from '../../UI';

const PannellumViewer: React.FC<PanoramaViewerProps> = ({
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
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      console.error('Pannellum: Container ref not available');
      return;
    }

    // Load Pannellum from CDN if not available
    if (!(window as any).pannellum) {
      console.log('Pannellum: Loading from CDN...');
      const script = document.createElement('script');
      script.src = 'https://cdn.pannellum.org/2.5/pannellum.js';
      script.onload = () => {
        console.log('Pannellum: CDN script loaded');
        initViewer();
      };
      script.onerror = () => {
        console.error('Pannellum: Failed to load CDN script');
        setError('Failed to load Pannellum library');
        setIsLoading(false);
      };
      document.head.appendChild(script);
      
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdn.pannellum.org/2.5/pannellum.css';
      document.head.appendChild(link);
    } else {
      console.log('Pannellum: Using existing library');
      initViewer();
    }

    function initViewer() {
      console.log('Pannellum: initViewer called');
      if (!containerRef.current) {
        console.error('Pannellum: Container ref not available in initViewer');
        return;
      }
      
      console.log('Pannellum: Container element:', containerRef.current);
      console.log('Pannellum: Container dimensions:', containerRef.current.offsetWidth, 'x', containerRef.current.offsetHeight);
      console.log('Pannellum: Window pannellum object:', (window as any).pannellum);
      
      try {
        console.log('Pannellum: Creating viewer...');
        // Initialize Pannellum viewer first without hotSpots
        const pannellumViewer = (window as any).pannellum.viewer(containerRef.current, {
          type: 'equirectangular',
          panorama: panorama.imageUrl,
          pitch: panorama.initialView?.pitch || 0,
          yaw: panorama.initialView?.yaw || 0,
          hfov: panorama.initialView?.fov || 100,
          autoLoad: true,
          autoRotate: false,
          showZoomCtrl: true,
          showFullscreenCtrl: true,
          showControls: true,
        });
        
        console.log('Pannellum: Viewer created:', pannellumViewer);

      viewerRef.current = pannellumViewer;

      // Add event listeners
      pannellumViewer.on('load', () => {
        console.log('Pannellum: Panorama loaded, adding hotspots...');
        
        // Add hotspots after panorama loads
        panorama.markers.forEach((marker) => {
          try {
            console.log(`Pannellum: Adding hotspot ${marker.id} at (${marker.position.x}°, ${marker.position.y}°)`);
            pannellumViewer.addHotSpot({
              id: marker.id,
              pitch: marker.position.y,
              yaw: marker.position.x,
              type: 'info',
              text: marker.title,
              clickHandlerFunc: () => {
                console.log('Pannellum: Hotspot clicked:', marker.id);
                if (onMarkerClick) {
                  onMarkerClick(marker);
                }
              },
              createTooltipFunc: () => {
                const tooltip = document.createElement('div');
                tooltip.className = 'pannellum-tooltip';
                tooltip.style.cssText = `
                  background: rgba(0, 0, 0, 0.8);
                  color: white;
                  padding: 10px;
                  border-radius: 8px;
                  max-width: 200px;
                  font-family: Arial, sans-serif;
                  font-size: 14px;
                  line-height: 1.4;
                  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
                `;
                
                if (marker.infoContent) {
                  tooltip.innerHTML = `
                    <div class="tooltip-content">
                      <h3 style="margin: 0 0 5px 0; font-weight: bold;">${marker.infoContent.title}</h3>
                      <p style="margin: 0; opacity: 0.9;">${marker.infoContent.description}</p>
                    </div>
                  `;
                } else {
                  tooltip.innerHTML = `
                    <div class="tooltip-content">
                      <h3 style="margin: 0 0 5px 0; font-weight: bold;">${marker.title}</h3>
                      <p style="margin: 0; opacity: 0.9;">${marker.description}</p>
                    </div>
                  `;
                }
                
                return tooltip;
              },
            });
          } catch (error) {
            console.error(`Pannellum: Failed to add hotspot ${marker.id}:`, error);
          }
        });
        
        setIsLoading(false);
        if (onLoadComplete) {
          onLoadComplete();
        }
      });

      pannellumViewer.on('error', (err: any) => {
        setError('Failed to load panorama');
        setIsLoading(false);
        if (onError) {
          onError(new Error(err?.message || 'Failed to load panorama'));
        }
      });

      if (onViewChange) {
        pannellumViewer.on('mouseup', () => {
          const pitch = pannellumViewer.getPitch();
          const yaw = pannellumViewer.getYaw();
          const hfov = pannellumViewer.getHfov();
          onViewChange({ pitch, yaw, fov: hfov });
        });
      }


        return () => {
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
    }
  }, [panorama, onMarkerClick, onViewChange, onLoadComplete, onError]);

  if (error) {
    return (
      <div className={`relative w-full h-full min-h-96 bg-black rounded-lg overflow-hidden flex items-center justify-center ${className}`} style={style}>
        <div className="text-white text-center">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full min-h-96 bg-black rounded-lg overflow-hidden ${className}`} style={style}>
      <div 
        ref={containerRef} 
        style={{ 
          width: '100%', 
          height: '100%', 
          minHeight: '600px',
          minWidth: '800px',
          backgroundColor: '#333'
        }} 
      />
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <LoadingSpinner size="lg" text="Loading panorama..." />
        </div>
      )}
    </div>
  );
};

export default PannellumViewer;
