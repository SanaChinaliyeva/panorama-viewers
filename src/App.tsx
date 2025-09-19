import { Routes, Route } from 'react-router-dom';
import { PanoramaProvider } from './contexts/PanoramaContext';
import { ProjectProvider } from './contexts/ProjectContext';
import MainPanoramaView from './pages/MainPanoramaView';
import ProjectDetails from './pages/ProjectDetails';
import Contact from './pages/Contact';
import ViewerComparison from './pages/ViewerComparison';
// Viewer test routes
import PannellumTest from './pages/tests/PannellumTest';
import PanolensTest from './pages/tests/PanolensTest';
import PhotoSphereTest from './pages/tests/PhotoSphereTest';
import MarzipanoTest from './pages/tests/MarzipanoTest';

function App() {
  return (
    <ProjectProvider>
      <PanoramaProvider>
        <div className="min-h-screen">
          <Routes>
            {/* Main panorama viewing experience */}
            <Route path="/" element={<MainPanoramaView />} />
            
            {/* Project details shown when marker clicked */}
            <Route path="/project/:id" element={<ProjectDetails />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Viewer library testing routes */}
            <Route path="/test/pannellum" element={<PannellumTest />} />
            <Route path="/test/panolens" element={<PanolensTest />} />
            <Route path="/test/photosphere" element={<PhotoSphereTest />} />
            <Route path="/test/marzipano" element={<MarzipanoTest />} />
            <Route path="/compare-viewers" element={<ViewerComparison />} />
          </Routes>
        </div>
      </PanoramaProvider>
    </ProjectProvider>
  );
}

export default App;
