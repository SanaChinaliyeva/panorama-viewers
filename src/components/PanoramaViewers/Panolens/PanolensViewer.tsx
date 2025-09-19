import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
// @ts-ignore - Panolens doesn't have TypeScript definitions
import * as PANOLENS from 'panolens';
import { PanoramaViewerProps } from '../../../types';
import { LoadingSpinner } from '../../UI';

const PanolensViewer: React.FC<PanoramaViewerProps> = ({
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
  const panoramaRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    try {
      // Initialize viewer
      const viewer = new PANOLENS.Viewer({
        container: containerRef.current,
        autoRotate: false,
        autoRotateSpeed: 0.5,
        controlBar: false,
        reverseDragging: false,
      });

      viewerRef.current = viewer;

      // Create panorama
      const pano = new PANOLENS.ImagePanorama(panorama.imageUrl);
      panoramaRef.current = pano;

      // Set initial view if provided
      if (panorama.initialView) {
        viewer.setCameraFov(panorama.initialView.fov);
        viewer.camera.position.set(
          Math.cos(panorama.initialView.yaw) * Math.cos(panorama.initialView.pitch),
          Math.sin(panorama.initialView.pitch),
          Math.sin(panorama.initialView.yaw) * Math.cos(panorama.initialView.pitch)
        );
      }

      // Add markers
      panorama.markers.forEach((marker) => {
        const infospot = new PANOLENS.Infospot(50, PANOLENS.DataImage.Info);
        infospot.position.set(marker.position.x, marker.position.y, marker.position.z);
        infospot.addHoverText(marker.title);
        
        if (marker.infoContent) {
          infospot.addHoverElement(createMarkerElement(marker), 300);
        }

        infospot.addEventListener('click', () => {
          if (onMarkerClick) {
            onMarkerClick(marker);
          }
          if (marker.targetPanoramaId) {
            // Handle navigation to other panoramas
            console.log('Navigate to panorama:', marker.targetPanoramaId);
          }
        });

        pano.add(infospot);
      });

      // Event listeners
      pano.addEventListener('load', () => {
        setIsLoading(false);
        if (onLoadComplete) {
          onLoadComplete();
        }
      });

      pano.addEventListener('error', (event: any) => {
        setError('Failed to load panorama');
        setIsLoading(false);
        if (onError) {
          onError(new Error(event.message || 'Failed to load panorama'));
        }
      });

      // View change listener
      if (onViewChange) {
        const handleViewChange = () => {
          const camera = viewer.camera;
          const spherical = new THREE.Spherical();
          spherical.setFromVector3(camera.position);
          
          onViewChange({
            pitch: spherical.phi - Math.PI / 2,
            yaw: spherical.theta,
            fov: camera.fov,
          });
        };

        viewer.addEventListener('view-change', handleViewChange);
      }

      viewer.add(pano);

      return () => {
        if (viewerRef.current) {
          viewerRef.current.dispose();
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

  const createMarkerElement = (marker: any) => {
    const element = document.createElement('div');
    element.className = 'panolens-marker-popup';
    element.style.cssText = `
      background: rgba(0, 0, 0, 0.8);
      color: white;
      padding: 15px;
      border-radius: 8px;
      max-width: 250px;
      font-family: Arial, sans-serif;
      font-size: 14px;
      line-height: 1.4;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    element.innerHTML = `
      <div class="marker-popup-content">
        <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: bold;">${marker.infoContent.title}</h3>
        <p style="margin: 0; opacity: 0.9;">${marker.infoContent.description}</p>
        ${marker.infoContent.images ? 
          marker.infoContent.images.map((img: string) => 
            `<img src="${img}" alt="${marker.infoContent.title}" style="width: 100%; height: auto; margin-top: 10px; border-radius: 4px;" />`
          ).join('') : ''
        }
      </div>
    `;
    return element;
  };

  if (error) {
    return (
      <div className={`panolens-viewer error ${className}`} style={style}>
        <div className="error-message">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`panolens-viewer ${className}`} style={style}>
      <div ref={containerRef} className="panolens-container" />
      {isLoading && (
        <div className="panolens-loading">
          <LoadingSpinner size="lg" text="Loading panorama..." />
        </div>
      )}
    </div>
  );
};

export default PanolensViewer;
