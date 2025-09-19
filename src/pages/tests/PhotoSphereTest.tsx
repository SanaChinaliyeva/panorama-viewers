import React from 'react';
import { Link } from 'react-router-dom';
import { PhotoSphereViewer } from '../../components/PanoramaViewers';
import { PanoramaData } from '../../types';

const testPanorama: PanoramaData = {
  id: 'photosphere-test',
  title: 'PhotoSphere Viewer Test',
  imageUrl: '/assets/panoramas/test_panorama_small.jpg',
  thumbnailUrl: '/assets/panoramas/test_panorama_small.jpg',
  initialView: { pitch: 0, yaw: 180, fov: 90 },
  markers: [
    {
      id: 'test-marker-1',
      position: { x: 180, y: 0, z: 0 },
      title: 'Front Marker',
      description: 'This marker should be directly in front (initial view)',
      type: 'information',
      infoContent: {
        title: 'Front Marker',
        description: 'Testing marker at front position (180°, 0°) - should be visible immediately',
        images: []
      }
    },
    {
      id: 'test-marker-2',
      position: { x: 270, y: 0, z: 0 },
      title: 'Right Marker',
      description: 'This marker should be 90° to the right from initial view',
      type: 'information',
      infoContent: {
        title: 'Right Marker',
        description: 'Testing marker at right position (270°, 0°)',
        images: []
      }
    },
    {
      id: 'test-marker-3',
      position: { x: 0, y: 0, z: 0 },
      title: 'Back Marker',
      description: 'This marker should be behind you from initial view',
      type: 'information',
      infoContent: {
        title: 'Back Marker', 
        description: 'Testing marker at back position (0°, 0°)',
        images: []
      }
    },
    {
      id: 'test-marker-4',
      position: { x: 180, y: 30, z: 0 },
      title: 'Up Marker',
      description: 'This marker should be above center from initial view',
      type: 'information',
      infoContent: {
        title: 'Up Marker',
        description: 'Testing marker at up position (180°, 30°)',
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

const PhotoSphereTest: React.FC = () => {
  const handleMarkerClick = (marker: any) => {
    alert(`Clicked marker: ${marker.title}`);
  };

  return (
    <div className="w-full h-screen relative">
      {/* Navigation */}
      <div className="absolute top-4 left-4 z-10 bg-black bg-opacity-70 text-white p-4 rounded-lg">
        <h2 className="text-xl font-bold mb-2">PhotoSphere Test</h2>
        <div className="space-y-2">
          <Link to="/" className="block text-blue-300 hover:text-blue-100">← Back to Main</Link>
          <Link to="/compare-viewers" className="block text-blue-300 hover:text-blue-100">Compare Viewers</Link>
        </div>
      </div>

      {/* Viewer Info */}
      <div className="absolute top-4 right-4 z-10 bg-black bg-opacity-70 text-white p-4 rounded-lg">
        <h3 className="font-bold mb-2">PhotoSphere Features</h3>
        <ul className="text-sm space-y-1">
          <li>• Modern ES6+ architecture</li>
          <li>• Rich plugin ecosystem</li>
          <li>• Advanced markers</li>
          <li>• Touch gestures</li>
        </ul>
      </div>

      {/* PhotoSphere Viewer */}
      <PhotoSphereViewer
        panorama={testPanorama}
        onMarkerClick={handleMarkerClick}
        className="w-full h-full"
      />
    </div>
  );
};

export default PhotoSphereTest;
