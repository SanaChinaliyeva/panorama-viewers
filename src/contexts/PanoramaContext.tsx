import { createContext, useContext, useReducer, ReactNode } from 'react';
import { PanoramaData, PanoramaContextType } from '../types';

interface PanoramaState {
  currentPanorama: PanoramaData | null;
  panoramas: PanoramaData[];
  isLoading: boolean;
  error: string | null;
}

type PanoramaAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_PANORAMAS'; payload: PanoramaData[] }
  | { type: 'SET_CURRENT_PANORAMA'; payload: PanoramaData }
  | { type: 'NAVIGATE_TO_PANORAMA'; payload: string };

const initialState: PanoramaState = {
  currentPanorama: null,
  panoramas: [],
  isLoading: false,
  error: null,
};

function panoramaReducer(state: PanoramaState, action: PanoramaAction): PanoramaState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'SET_PANORAMAS':
      return { ...state, panoramas: action.payload, isLoading: false };
    case 'SET_CURRENT_PANORAMA':
      return { ...state, currentPanorama: action.payload };
    case 'NAVIGATE_TO_PANORAMA':
      const targetPanorama = state.panoramas.find(p => p.id === action.payload);
      return {
        ...state,
        currentPanorama: targetPanorama || state.currentPanorama,
      };
    default:
      return state;
  }
}

const PanoramaContext = createContext<PanoramaContextType | undefined>(undefined);

interface PanoramaProviderProps {
  children: ReactNode;
}

export function PanoramaProvider({ children }: PanoramaProviderProps) {
  const [state, dispatch] = useReducer(panoramaReducer, initialState);

  const setCurrentPanorama = (panorama: PanoramaData) => {
    dispatch({ type: 'SET_CURRENT_PANORAMA', payload: panorama });
  };

  const navigateToPanorama = (panoramaId: string) => {
    dispatch({ type: 'NAVIGATE_TO_PANORAMA', payload: panoramaId });
  };

  const contextValue: PanoramaContextType = {
    currentPanorama: state.currentPanorama,
    panoramas: state.panoramas,
    isLoading: state.isLoading,
    error: state.error,
    setCurrentPanorama,
    navigateToPanorama,
  };

  return (
    <PanoramaContext.Provider value={contextValue}>
      {children}
    </PanoramaContext.Provider>
  );
}

export function usePanorama(): PanoramaContextType {
  const context = useContext(PanoramaContext);
  if (context === undefined) {
    throw new Error('usePanorama must be used within a PanoramaProvider');
  }
  return context;
}
