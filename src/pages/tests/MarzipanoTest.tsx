import React from 'react';
import { Link } from 'react-router-dom';
import { MarzipanoViewer } from '../../components/PanoramaViewers';
import { PanoramaData } from '../../types';

const testPanorama: PanoramaData = {
  id: 'marzipano-test',
  title: 'Marzipano Viewer Test',
  imageUrl: '/assets/panoramas/test_panorama.JPG',
  thumbnailUrl: '/assets/panoramas/test_panorama.JPG',
  initialView: { pitch: 0, yaw: 180, fov: 90 },
  markers: [
    {
      id: 'test-marker',
      position: { x: 90, y: 0, z: 0 },
      title: 'Test Marker',
      description: 'This is a test marker for Marzipano',
      type: 'information',
      infoContent: {
        title: 'Marzipano Test Marker',
        description: 'Testing marker functionality in Marzipano viewer',
        images: []
      }
    }
  ],
  metadata: {
    captureDate: new Date().toISOString(),
    location: '34°48\'16.6"N 32°59\'47.0"E',
    photographer: 'Test'
  }
};

const MarzipanoTest: React.FC = () => {
  const handleMarkerClick = (marker: any) => {
    alert(`Clicked marker: ${marker.title}`);
  };

  return (
    <div className="w-full h-screen relative">
      {/* Navigation */}
      <div className="absolute top-4 left-4 z-10 bg-black bg-opacity-70 text-white p-4 rounded-lg">
        <h2 className="text-xl font-bold mb-2">Marzipano Test</h2>
        <div className="space-y-2">
          <Link to="/" className="block text-blue-300 hover:text-blue-100">← Back to Main</Link>
          <Link to="/compare-viewers" className="block text-blue-300 hover:text-blue-100">Compare Viewers</Link>
        </div>
      </div>

      {/* Viewer Info */}
      <div className="absolute top-4 right-4 z-10 bg-black bg-opacity-70 text-white p-4 rounded-lg">
        <h3 className="font-bold mb-2">Marzipano Features</h3>
        <ul className="text-sm space-y-1">
          <li>• Google developed</li>
          <li>• Multi-resolution tiles</li>
          <li>• High performance</li>
          <li>• Professional grade</li>
        </ul>
      </div>

      {/* Marzipano Viewer */}
      <MarzipanoViewer
        panorama={testPanorama}
        onMarkerClick={handleMarkerClick}
        className="w-full h-full"
      />
    </div>
  );
};

export default MarzipanoTest;
