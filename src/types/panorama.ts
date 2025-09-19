export interface PanoramaMarker {
  id: string;
  position: {
    x: number;
    y: number;
    z: number;
  };
  title: string;
  description: string;
  type: 'navigation' | 'information' | 'feature';
  targetPanoramaId?: string;
  infoContent?: {
    title: string;
    description: string;
    images?: string[];
  };
}

export interface PanoramaData {
  id: string;
  title: string;
  imageUrl: string;
  thumbnailUrl: string;
  markers: PanoramaMarker[];
  initialView?: {
    pitch: number;
    yaw: number;
    fov: number;
  };
  metadata?: {
    captureDate: string;
    location: string;
    photographer?: string;
  };
}

export interface PanoramaViewerProps {
  panorama: PanoramaData;
  onMarkerClick?: (marker: PanoramaMarker) => void;
  onViewChange?: (view: { pitch: number; yaw: number; fov: number }) => void;
  onLoadComplete?: () => void;
  onError?: (error: Error) => void;
  className?: string;
  style?: React.CSSProperties;
}

export interface PanoramaContextType {
  currentPanorama: PanoramaData | null;
  panoramas: PanoramaData[];
  isLoading: boolean;
  error: string | null;
  setCurrentPanorama: (panorama: PanoramaData) => void;
  navigateToPanorama: (panoramaId: string) => void;
}

export type ViewerLibrary = 'panolens' | 'pannellum' | 'photosphere' | 'marzipano';
