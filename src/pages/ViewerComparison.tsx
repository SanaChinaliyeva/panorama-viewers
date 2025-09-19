import React, { useState } from 'react';
import { 
  PanolensViewer, 
  PannellumViewer, 
  PhotoSphereViewer, 
  MarzipanoViewer 
} from '../components/PanoramaViewers';
import { Button, Card } from '../components/UI';
import { PanoramaData, ViewerLibrary } from '../types';

// Sample panorama data for testing with your image
const samplePanorama: PanoramaData = {
  id: 'sample-1',
  title: 'Comparison Test Panorama',
  imageUrl: '/assets/panoramas/test_panorama.JPG',
  thumbnailUrl: '/assets/panoramas/test_panorama.JPG',
  initialView: {
    pitch: 0,
    yaw: 0,
    fov: 100,
  },
  markers: [
    {
      id: 'marker-1',
      position: { x: 0.5, y: 0.2, z: -0.8 },
      title: 'Information Point',
      description: 'This is a sample information marker',
      type: 'information',
      infoContent: {
        title: 'Sample Information',
        description: 'This is detailed information about this location.',
        images: []
      }
    },
    {
      id: 'marker-2',
      position: { x: -0.7, y: 0.1, z: 0.5 },
      title: 'Navigation Point',
      description: 'Click to navigate to another view',
      type: 'navigation',
      targetPanoramaId: 'sample-2'
    },
    {
      id: 'marker-3',
      position: { x: 0.8, y: -0.1, z: 0.3 },
      title: 'Feature Highlight',
      description: 'This highlights a special feature',
      type: 'feature'
    }
  ],
  metadata: {
    captureDate: '2024-01-01',
    location: '34°48\'16.6"N 32°59\'47.0"E',
    photographer: 'Test Photographer'
  }
};

const ViewerComparison: React.FC = () => {
  const [selectedViewer, setSelectedViewer] = useState<ViewerLibrary>('panolens');
  const [currentView, setCurrentView] = useState<any>(null);
  const [loadingStates, setLoadingStates] = useState<Record<ViewerLibrary, boolean>>({
    panolens: true,
    pannellum: true,
    photosphere: true,
    marzipano: true,
  });

  const viewers: Array<{ id: ViewerLibrary; name: string; description: string }> = [
    {
      id: 'panolens',
      name: 'Panolens.js',
      description: 'Three.js-based panorama viewer with advanced 3D features'
    },
    {
      id: 'pannellum',
      name: 'Pannellum',
      description: 'Lightweight WebGL panorama viewer with good performance'
    },
    {
      id: 'photosphere',
      name: 'Photo Sphere Viewer',
      description: 'Feature-rich panorama viewer with plugin system'
    },
    {
      id: 'marzipano',
      name: 'Marzipano',
      description: 'Google-developed panorama viewer optimized for virtual tours'
    }
  ];

  const handleMarkerClick = (marker: any) => {
    console.log('Marker clicked:', marker);
    alert(`Clicked marker: ${marker.title}\n${marker.description}`);
  };

  const handleViewChange = (view: any) => {
    setCurrentView(view);
  };

  const handleLoadComplete = (viewerId: ViewerLibrary) => {
    setLoadingStates(prev => ({ ...prev, [viewerId]: false }));
  };

  const handleError = (error: Error) => {
    console.error('Panorama viewer error:', error);
  };

  const renderViewer = (viewerId: ViewerLibrary) => {
    const commonProps = {
      panorama: samplePanorama,
      onMarkerClick: handleMarkerClick,
      onViewChange: handleViewChange,
      onLoadComplete: () => handleLoadComplete(viewerId),
      onError: handleError,
      className: 'comparison-viewer',
    };

    switch (viewerId) {
      case 'panolens':
        return <PanolensViewer {...commonProps} />;
      case 'pannellum':
        return <PannellumViewer {...commonProps} />;
      case 'photosphere':
        return <PhotoSphereViewer {...commonProps} />;
      case 'marzipano':
        return <MarzipanoViewer {...commonProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="viewer-comparison">
      <div className="container">
        <header className="comparison-header">
          <h1>Panorama Viewer Comparison</h1>
          <p className="text-secondary">
            Compare different panorama viewer libraries to find the best fit for your needs.
          </p>
        </header>

        <div className="viewer-selector">
          <h2>Select Viewer Library</h2>
          <div className="viewer-buttons">
            {viewers.map((viewer) => (
              <Button
                key={viewer.id}
                variant={selectedViewer === viewer.id ? 'primary' : 'outline'}
                onClick={() => setSelectedViewer(viewer.id)}
                className="viewer-button"
              >
                {viewer.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="comparison-grid">
          <div className="viewer-section">
            <Card className="viewer-card">
              <div className="card__header">
                <h3 className="card__title">
                  {viewers.find(v => v.id === selectedViewer)?.name}
                </h3>
                <p className="card__subtitle">
                  {viewers.find(v => v.id === selectedViewer)?.description}
                </p>
              </div>
              <div className="card__content">
                <div className="viewer-container">
                  {renderViewer(selectedViewer)}
                </div>
              </div>
            </Card>
          </div>

          <div className="info-section">
            <Card className="info-card">
              <div className="card__header">
                <h3 className="card__title">Viewer Information</h3>
              </div>
              <div className="card__content">
                <div className="info-grid">
                  <div className="info-item">
                    <strong>Library:</strong>
                    <span>{viewers.find(v => v.id === selectedViewer)?.name}</span>
                  </div>
                  <div className="info-item">
                    <strong>Status:</strong>
                    <span className={loadingStates[selectedViewer] ? 'status-loading' : 'status-ready'}>
                      {loadingStates[selectedViewer] ? 'Loading...' : 'Ready'}
                    </span>
                  </div>
                  <div className="info-item">
                    <strong>Markers:</strong>
                    <span>{samplePanorama.markers.length} markers</span>
                  </div>
                  {currentView && (
                    <>
                      <div className="info-item">
                        <strong>Pitch:</strong>
                        <span>{currentView.pitch?.toFixed(2)}°</span>
                      </div>
                      <div className="info-item">
                        <strong>Yaw:</strong>
                        <span>{currentView.yaw?.toFixed(2)}°</span>
                      </div>
                      <div className="info-item">
                        <strong>FOV:</strong>
                        <span>{currentView.fov?.toFixed(2)}°</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </Card>

            <Card className="features-card">
              <div className="card__header">
                <h3 className="card__title">Test Features</h3>
              </div>
              <div className="card__content">
                <ul className="feature-list">
                  <li>✓ 360° Panorama Display</li>
                  <li>✓ Interactive Markers/Hotspots</li>
                  <li>✓ Mouse/Touch Navigation</li>
                  <li>✓ Zoom Controls</li>
                  <li>✓ Initial View Positioning</li>
                  <li>✓ Marker Click Events</li>
                  <li>✓ View Change Tracking</li>
                  <li>✓ Error Handling</li>
                  <li>✓ Loading States</li>
                  <li>✓ Responsive Design</li>
                </ul>
              </div>
            </Card>

            <Card className="performance-card">
              <div className="card__header">
                <h3 className="card__title">Performance Notes</h3>
              </div>
              <div className="card__content">
                <div className="performance-info">
                  {selectedViewer === 'panolens' && (
                    <div>
                      <strong>Panolens.js:</strong>
                      <p>Built on Three.js, provides excellent 3D capabilities but larger bundle size. Great for complex interactions and animations.</p>
                    </div>
                  )}
                  {selectedViewer === 'pannellum' && (
                    <div>
                      <strong>Pannellum:</strong>
                      <p>Lightweight and fast WebGL implementation. Excellent performance on mobile devices with good cross-browser compatibility.</p>
                    </div>
                  )}
                  {selectedViewer === 'photosphere' && (
                    <div>
                      <strong>Photo Sphere Viewer:</strong>
                      <p>Feature-rich with extensive plugin ecosystem. Good balance between features and performance.</p>
                    </div>
                  )}
                  {selectedViewer === 'marzipano' && (
                    <div>
                      <strong>Marzipano:</strong>
                      <p>Google-developed, optimized for virtual tours. Excellent performance with multi-resolution support.</p>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewerComparison;
