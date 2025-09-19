import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PannellumViewer } from '../components/PanoramaViewers';
import { PanoramaData, PanoramaMarker } from '../types';

// Main panorama data with your coordinates and test image
const mainPanoramaData: PanoramaData = {
  id: 'main-panorama',
  title: 'Main Panorama View',
  imageUrl: '/assets/panoramas/test_panorama.JPG',
  thumbnailUrl: '/assets/panoramas/test_panorama.JPG',
  initialView: { 
    pitch: 0, 
    yaw: 180, // South direction
    fov: 90 
  },
  markers: [
    // Sample project markers - you can add more based on your projects
    {
      id: 'project-1',
      position: { x: 150, y: -10, z: 0 }, // Adjust positions as needed
      title: 'Residential Complex A',
      description: 'Luxury residential development',
      type: 'information',
      targetPanoramaId: 'project-1',
      infoContent: {
        title: 'Residential Complex A',
        description: 'Modern residential complex with panoramic sea views',
        images: []
      }
    },
    {
      id: 'project-2',
      position: { x: -45, y: 5, z: 0 },
      title: 'Commercial Center B',
      description: 'Mixed-use commercial development',
      type: 'information',
      targetPanoramaId: 'project-2',
      infoContent: {
        title: 'Commercial Center B',
        description: 'State-of-the-art commercial and retail space',
        images: []
      }
    },
    {
      id: 'project-3',
      position: { x: 45, y: -5, z: 0 },
      title: 'Marina Development',
      description: 'Waterfront marina and yacht club',
      type: 'information',
      targetPanoramaId: 'project-3',
      infoContent: {
        title: 'Marina Development',
        description: 'Exclusive marina with luxury amenities',
        images: []
      }
    }
  ],
  metadata: {
    captureDate: new Date().toISOString(),
    location: '34°48\'16.6"N 32°59\'47.0"E',
    photographer: 'Panorama Survey'
  }
};

const MainPanoramaView: React.FC = () => {
  const [selectedMarker, setSelectedMarker] = useState<PanoramaMarker | null>(null);
  const [showInfo, setShowInfo] = useState(false);

  const handleMarkerClick = (marker: PanoramaMarker) => {
    setSelectedMarker(marker);
    setShowInfo(true);
  };

  const handleViewProject = () => {
    if (selectedMarker?.targetPanoramaId) {
      // Navigate to project details
      window.location.href = `/project/${selectedMarker.targetPanoramaId}`;
    }
  };

  return (
    <div className="relative w-full h-screen">
      {/* Main Panorama Viewer */}
      <PannellumViewer
        panorama={mainPanoramaData}
        onMarkerClick={handleMarkerClick}
        className="w-full h-full"
      />

      {/* Location Info Overlay */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-70 text-white p-4 rounded-lg">
        <h2 className="text-xl font-bold mb-2">Location Information</h2>
        <div className="space-y-1 text-sm">
          <p><strong>Coordinates:</strong> {mainPanoramaData.metadata?.location}</p>
          <p><strong>Height:</strong> 13m above ground level</p>
          <p><strong>Direction:</strong> South</p>
        </div>
      </div>

      {/* Viewer Testing Navigation */}
      <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white p-4 rounded-lg">
        <h3 className="text-lg font-bold mb-2">Test Viewers</h3>
        <div className="space-y-2">
          <Link 
            to="/test/pannellum" 
            className="block px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded text-center transition-colors"
          >
            Pannellum Test
          </Link>
          <Link 
            to="/test/panolens" 
            className="block px-3 py-2 bg-green-600 hover:bg-green-700 rounded text-center transition-colors"
          >
            Panolens Test
          </Link>
          <Link 
            to="/test/photosphere" 
            className="block px-3 py-2 bg-purple-600 hover:bg-purple-700 rounded text-center transition-colors"
          >
            PhotoSphere Test
          </Link>
          <Link 
            to="/test/marzipano" 
            className="block px-3 py-2 bg-orange-600 hover:bg-orange-700 rounded text-center transition-colors"
          >
            Marzipano Test
          </Link>
          <Link 
            to="/compare-viewers" 
            className="block px-3 py-2 bg-gray-600 hover:bg-gray-700 rounded text-center transition-colors"
          >
            Compare All
          </Link>
        </div>
      </div>

      {/* Project Info Modal */}
      {showInfo && selectedMarker && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
            <h3 className="text-xl font-bold mb-4">{selectedMarker.infoContent?.title}</h3>
            <p className="text-gray-700 mb-6">{selectedMarker.infoContent?.description}</p>
            
            <div className="flex gap-3">
              <button
                onClick={handleViewProject}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors"
              >
                View Project Details
              </button>
              <button
                onClick={() => setShowInfo(false)}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-700 rounded transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 text-white p-4 rounded-lg max-w-sm">
        <h4 className="font-bold mb-2">Instructions</h4>
        <ul className="text-sm space-y-1">
          <li>• Click and drag to look around</li>
          <li>• Scroll to zoom in/out</li>
          <li>• Click markers to view project information</li>
          <li>• Use the test links to try different viewers</li>
        </ul>
      </div>
    </div>
  );
};

export default MainPanoramaView;
