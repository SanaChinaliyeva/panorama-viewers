import React, { useState } from 'react';
import { PanolensViewer } from '../components/PanoramaViewers';
import { Card, Button } from '../components/UI';
import { PanoramaData, ViewerLibrary } from '../types';
// import { usePanorama } from '../contexts/PanoramaContext';

// Sample panorama data
const samplePanoramas: PanoramaData[] = [
  {
    id: 'living-room',
    title: 'Modern Living Room',
    imageUrl: 'https://pannellum.org/images/alma.jpg',
    thumbnailUrl: 'https://pannellum.org/images/alma-thumb.jpg',
    initialView: { pitch: 0, yaw: 0, fov: 100 },
    markers: [
      {
        id: 'kitchen',
        position: { x: 0.5, y: 0.1, z: -0.8 },
        title: 'Kitchen View',
        description: 'Navigate to kitchen area',
        type: 'navigation',
        targetPanoramaId: 'kitchen'
      },
      {
        id: 'balcony-info',
        position: { x: -0.7, y: 0.2, z: 0.5 },
        title: 'Balcony Access',
        description: 'Private balcony with city views',
        type: 'information',
        infoContent: {
          title: 'Private Balcony',
          description: 'Enjoy stunning city views from your private balcony. Perfect for morning coffee or evening relaxation.',
          images: []
        }
      }
    ],
    metadata: {
      captureDate: '2024-01-15',
      location: 'Living Room',
      photographer: 'Professional Photography'
    }
  },
  {
    id: 'kitchen',
    title: 'Modern Kitchen',
    imageUrl: 'https://pannellum.org/images/bma-0.jpg',
    thumbnailUrl: 'https://pannellum.org/images/bma-0.jpg',
    initialView: { pitch: 0, yaw: 180, fov: 100 },
    markers: [
      {
        id: 'living-room-nav',
        position: { x: 0.8, y: 0.1, z: 0.3 },
        title: 'Living Room',
        description: 'Return to living room',
        type: 'navigation',
        targetPanoramaId: 'living-room'
      },
      {
        id: 'appliances',
        position: { x: -0.2, y: -0.1, z: -0.9 },
        title: 'Premium Appliances',
        description: 'High-end kitchen appliances included',
        type: 'feature',
        infoContent: {
          title: 'Premium Kitchen Appliances',
          description: 'All units come with premium stainless steel appliances including refrigerator, dishwasher, and gas range.',
          images: []
        }
      }
    ],
    metadata: {
      captureDate: '2024-01-15',
      location: 'Kitchen',
      photographer: 'Professional Photography'
    }
  }
];

const PanoramaExplorer: React.FC = () => {
  const [currentPanorama, setCurrentPanorama] = useState<PanoramaData>(samplePanoramas[0]);
  const [_selectedViewer] = useState<ViewerLibrary>('panolens');
  const [isInfoPanelOpen, setIsInfoPanelOpen] = useState(false);
  const [selectedMarker, setSelectedMarker] = useState<any>(null);

  const handleMarkerClick = (marker: any) => {
    if (marker.type === 'navigation' && marker.targetPanoramaId) {
      const targetPanorama = samplePanoramas.find(p => p.id === marker.targetPanoramaId);
      if (targetPanorama) {
        setCurrentPanorama(targetPanorama);
      }
    } else {
      setSelectedMarker(marker);
      setIsInfoPanelOpen(true);
    }
  };

  const handleViewChange = (view: any) => {
    // Handle view change if needed
    console.log('View changed:', view);
  };

  const handleLoadComplete = () => {
    console.log('Panorama loaded');
  };

  const handleError = (error: Error) => {
    console.error('Panorama error:', error);
  };

  return (
    <div className="panorama-explorer">
      <div className="explorer-container">
        {/* Main Panorama Viewer */}
        <div className="panorama-section">
          <div className="panorama-header">
            <div className="panorama-info">
              <h1>{currentPanorama.title}</h1>
              <p className="panorama-meta">
                📍 {currentPanorama.metadata?.location} • 
                📅 {new Date(currentPanorama.metadata?.captureDate || '').toLocaleDateString()}
              </p>
            </div>
            <div className="panorama-controls">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsInfoPanelOpen(!isInfoPanelOpen)}
              >
                {isInfoPanelOpen ? 'Hide Info' : 'Show Info'}
              </Button>
            </div>
          </div>

          <div className="panorama-viewer-container">
            <PanolensViewer
              panorama={currentPanorama}
              onMarkerClick={handleMarkerClick}
              onViewChange={handleViewChange}
              onLoadComplete={handleLoadComplete}
              onError={handleError}
              className="main-panorama-viewer"
            />
          </div>
        </div>

        {/* Side Panel */}
        <div className={`side-panel ${isInfoPanelOpen ? 'open' : ''}`}>
          <Card className="info-panel">
            <div className="card__header">
              <h3 className="card__title">
                {selectedMarker ? selectedMarker.title : 'Navigation'}
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsInfoPanelOpen(false)}
                className="close-panel-btn"
              >
                ✕
              </Button>
            </div>
            <div className="card__content">
              {selectedMarker ? (
                <div className="marker-details">
                  <p className="marker-description">{selectedMarker.description}</p>
                  {selectedMarker.infoContent && (
                    <div className="marker-info-content">
                      <h4>{selectedMarker.infoContent.title}</h4>
                      <p>{selectedMarker.infoContent.description}</p>
                    </div>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedMarker(null);
                      setIsInfoPanelOpen(false);
                    }}
                  >
                    Close Details
                  </Button>
                </div>
              ) : (
                <div className="navigation-panel">
                  <h4>Available Views</h4>
                  <div className="panorama-list">
                    {samplePanoramas.map((panorama) => (
                      <div
                        key={panorama.id}
                        className={`panorama-item ${
                          panorama.id === currentPanorama.id ? 'active' : ''
                        }`}
                        onClick={() => setCurrentPanorama(panorama)}
                      >
                        <img
                          src={panorama.thumbnailUrl}
                          alt={panorama.title}
                          className="panorama-thumbnail"
                        />
                        <div className="panorama-item-info">
                          <h5>{panorama.title}</h5>
                          <p>{panorama.metadata?.location}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="markers-info">
                    <h4>Interactive Elements</h4>
                    <div className="markers-list">
                      {currentPanorama.markers.map((marker) => (
                        <div key={marker.id} className="marker-info-item">
                          <div className="marker-type-icon">
                            {marker.type === 'navigation' && '🧭'}
                            {marker.type === 'information' && 'ℹ️'}
                            {marker.type === 'feature' && '⭐'}
                          </div>
                          <div className="marker-info-text">
                            <h6>{marker.title}</h6>
                            <p>{marker.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Instructions */}
      <div className="instructions-overlay">
        <Card className="instructions-card">
          <div className="card__content">
            <div className="instructions">
              <div className="instruction-item">
                <span className="instruction-icon">🖱️</span>
                <span>Click and drag to look around</span>
              </div>
              <div className="instruction-item">
                <span className="instruction-icon">🔍</span>
                <span>Scroll to zoom in/out</span>
              </div>
              <div className="instruction-item">
                <span className="instruction-icon">📍</span>
                <span>Click markers for more information</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PanoramaExplorer;
