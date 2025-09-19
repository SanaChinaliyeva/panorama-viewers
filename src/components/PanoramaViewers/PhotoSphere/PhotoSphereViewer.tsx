import React, { useEffect, useRef, useState } from 'react';
import { Viewer } from '@photo-sphere-viewer/core';
import { MarkersPlugin } from '@photo-sphere-viewer/markers-plugin';
import '@photo-sphere-viewer/core/index.css';
import '@photo-sphere-viewer/markers-plugin/index.css';
import { PanoramaViewerProps } from '../../../types';
import { LoadingSpinner } from '../../UI';

const PhotoSphereViewer: React.FC<PanoramaViewerProps> = ({
  panorama,
  onMarkerClick,
  onViewChange,
  onLoadComplete,
  onError,
  className = '',
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      console.error('PhotoSphere: Container ref not available');
      return;
    }

    console.log('PhotoSphere: Container element:', containerRef.current);
    console.log('PhotoSphere: Container dimensions:', containerRef.current.offsetWidth, 'x', containerRef.current.offsetHeight);
    console.log('PhotoSphere: Container parent:', containerRef.current.parentElement);

    // Wait a bit for DOM to be fully ready
    const initTimeout = setTimeout(() => {
      try {
      console.log('PhotoSphere: Initializing with panorama:', panorama.imageUrl);
      
      // Check WebGL support
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl') as WebGLRenderingContext | null;
      if (!gl) {
        console.error('PhotoSphere: WebGL not supported');
        setError('WebGL not supported in this browser');
        setIsLoading(false);
        return;
      }
      console.log('PhotoSphere: WebGL supported');
      console.log('PhotoSphere: WebGL Renderer:', gl.getParameter(gl.RENDERER));
      console.log('PhotoSphere: WebGL Vendor:', gl.getParameter(gl.VENDOR));
      
      console.log('PhotoSphere: Using local panorama:', panorama.imageUrl);
      
      // Use local image now that viewer works
      console.log('PhotoSphere: Creating viewer instance...');
      console.log('PhotoSphere: Config:', {
        container: containerRef.current,
        panorama: panorama.imageUrl,
        defaultYaw: (panorama.initialView?.yaw || 0) * (Math.PI / 180),
        defaultPitch: (panorama.initialView?.pitch || 0) * (Math.PI / 180),
        defaultZoomLvl: panorama.initialView?.fov ? (120 - panorama.initialView.fov) / 60 : 50,
      });
      
      const viewer = new Viewer({
        container: containerRef.current!,
        panorama: panorama.imageUrl,
        defaultYaw: (panorama.initialView?.yaw || 0) * (Math.PI / 180), // Convert to radians
        defaultPitch: (panorama.initialView?.pitch || 0) * (Math.PI / 180), // Convert to radians
        defaultZoomLvl: panorama.initialView?.fov ? (120 - panorama.initialView.fov) / 60 : 50,
        navbar: [
          'zoom',
          'move',
          'fullscreen',
        ],
        plugins: [
          [MarkersPlugin, {
            // Plugin configuration
          }],
        ],
        loadingImg: null, // Disable loading image
        loadingTxt: 'Loading panorama...', // Custom loading text
      });
      console.log('PhotoSphere: Viewer instance created successfully');
      
      viewerRef.current = viewer;

      // Simple ready event listener
      viewer.addEventListener('ready', () => {
        console.log('PhotoSphere: Viewer ready');
        console.log('PhotoSphere: Container dimensions:', containerRef.current?.offsetWidth, 'x', containerRef.current?.offsetHeight);
        console.log('PhotoSphere: Canvas elements:', containerRef.current?.querySelectorAll('canvas'));
        console.log('PhotoSphere: Viewer canvas:', viewer.renderer?.renderer?.domElement);
        
        // Check if canvas is visible
        const canvas = containerRef.current?.querySelector('canvas');
        if (canvas) {
          console.log('PhotoSphere: Canvas found:', canvas);
          console.log('PhotoSphere: Canvas dimensions:', canvas.width, 'x', canvas.height);
          console.log('PhotoSphere: Canvas style:', canvas.style.cssText);
          console.log('PhotoSphere: Canvas computed style:', window.getComputedStyle(canvas));
        } else {
          console.error('PhotoSphere: No canvas found!');
        }
        
        // Add markers after viewer is ready
        const markersPlugin = viewer.getPlugin(MarkersPlugin) as MarkersPlugin;
        console.log('PhotoSphere: MarkersPlugin:', markersPlugin);
        console.log('PhotoSphere: Panorama markers:', panorama.markers);
        if (markersPlugin && panorama.markers.length > 0) {
          console.log('PhotoSphere: Adding markers:', panorama.markers.length);
          
          panorama.markers.forEach((marker) => {
            try {
              const markerConfig = {
                id: marker.id,
                position: {
                  yaw: marker.position.x * (Math.PI / 180), // Convert degrees to radians
                  pitch: marker.position.y * (Math.PI / 180), // Convert degrees to radians
                },
                html: `<div class="photosphere-marker" style="
                  background: #007bff; 
                  border: 2px solid white; 
                  border-radius: 50%; 
                  width: 20px; 
                  height: 20px;
                  cursor: pointer;
                  box-shadow: 0 2px 4px rgba(0,0,0,0.3);
                "></div>`,
                width: 20,
                height: 20,
                anchor: 'center center',
                tooltip: {
                  content: marker.infoContent ? 
                    `<div style="padding: 10px; max-width: 200px;">
                      <h4 style="margin: 0 0 5px 0; font-weight: bold;">${marker.infoContent.title}</h4>
                      <p style="margin: 0; font-size: 14px;">${marker.infoContent.description}</p>
                    </div>` :
                    `<div style="padding: 10px;">
                      <h4 style="margin: 0 0 5px 0; font-weight: bold;">${marker.title}</h4>
                      <p style="margin: 0; font-size: 14px;">${marker.description}</p>
                    </div>`,
                  position: 'top center',
                },
                data: marker,
              };
              
              markersPlugin.addMarker(markerConfig);
              console.log(`PhotoSphere: Added marker ${marker.id} at position (${marker.position.x}°, ${marker.position.y}°)`);
            } catch (error) {
              console.error(`PhotoSphere: Failed to add marker ${marker.id}:`, error);
            }
          });
          
          // Add click event listener for markers
          markersPlugin.addEventListener('select-marker', (e) => {
            console.log('PhotoSphere: Marker clicked:', e.marker.data);
            if (onMarkerClick && e.marker.data) {
              onMarkerClick(e.marker.data);
            }
          });
        } else {
          console.log('PhotoSphere: No markers plugin or no markers to add');
        }
        
        console.log('PhotoSphere: Setting loading to false');
        setIsLoading(false);
        
        // Force a resize to fix canvas height issue
        setTimeout(() => {
          if (viewer && containerRef.current) {
            console.log('PhotoSphere: Forcing resize...');
            viewer.needsUpdate();
            viewer.resize();
            console.log('PhotoSphere: Resize completed');
          }
        }, 100);
        
        if (onLoadComplete) {
          onLoadComplete();
        }
      });

      viewer.addEventListener('panorama-error', (err: any) => {
        console.error('PhotoSphere: Panorama error:', err);
        console.error('PhotoSphere: Error details:', err.detail || err);
        setError(`Failed to load panorama: ${err?.message || err?.detail?.message || 'Unknown error'}`);
        setIsLoading(false);
        if (onError) {
          onError(new Error(err?.message || err?.detail?.message || 'Failed to load panorama'));
        }
      });

      viewer.addEventListener('error', (err: any) => {
        console.error('PhotoSphere: General error:', err);
        setError('PhotoSphere viewer error');
        setIsLoading(false);
        if (onError) {
          onError(new Error(err?.message || 'PhotoSphere viewer error'));
        }
      });

      // Add more debugging events
      viewer.addEventListener('panorama-loaded', () => {
        console.log('PhotoSphere: Panorama loaded successfully');
      });

      viewer.addEventListener('render', () => {
        console.log('PhotoSphere: First render completed');
      });

      // Add timeout to catch stuck loading
      const loadingTimeout = setTimeout(() => {
        console.error('PhotoSphere: Loading timeout - viewer may be stuck');
        if (isLoading) {
          setError('Panorama loading timeout');
          setIsLoading(false);
        }
      }, 10000); // 10 second timeout

      // Clear timeout when ready
      viewer.addEventListener('ready', () => {
        clearTimeout(loadingTimeout);
      });

      if (onViewChange) {
        viewer.addEventListener('position-updated', (e: any) => {
          onViewChange({
            pitch: e.pitch,
            yaw: e.yaw,
            fov: 120 - (e.zoomLevel * 60),
          });
        });
      }

      } catch (err) {
        console.error('PhotoSphere: Initialization error:', err);
        setError('Failed to initialize panorama viewer');
        setIsLoading(false);
        if (onError && err instanceof Error) {
          onError(err);
        }
      }
    }, 100); // Wait 100ms for DOM to be ready

    return () => {
      clearTimeout(initTimeout);
      if (viewerRef.current) {
        console.log('PhotoSphere: Cleaning up viewer');
        viewerRef.current.destroy();
      }
    };
  }, [panorama, onMarkerClick, onViewChange, onLoadComplete, onError]);


  if (error) {
    return (
      <div className={`photosphere-viewer error ${className}`} style={style}>
        <div className="error-message">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  console.log('PhotoSphere: Render - isLoading:', isLoading, 'error:', error);

  return (
    <div className={`photosphere-viewer ${className}`} style={{ width: '100%', height: '100%', position: 'relative', ...style }}>
      <div 
        ref={containerRef} 
        className="photosphere-container" 
        style={{ 
          width: '100%', 
          height: '100%', 
          minHeight: '600px',
          minWidth: '800px',
          backgroundColor: isLoading ? '#333' : 'transparent', // Change background when loading
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        }}
      />
      {isLoading && (
        <div 
          className="photosphere-loading" 
          style={{ 
            position: 'absolute', 
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}
        >
          <LoadingSpinner size="lg" text="Loading panorama..." />
        </div>
      )}
      {/* Debug info */}
      <div style={{ 
        position: 'absolute', 
        top: '10px', 
        left: '10px', 
        color: 'white', 
        background: 'rgba(0,0,0,0.7)', 
        padding: '5px',
        fontSize: '12px',
        zIndex: 2000
      }}>
        Loading: {isLoading ? 'true' : 'false'} | Error: {error || 'none'}
      </div>
    </div>
  );
};

export default PhotoSphereViewer;
