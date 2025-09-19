import { createContext, useContext, useReducer, ReactNode } from 'react';
import { ProjectDetails, ProjectContextType } from '../types';

interface ProjectState {
  currentProject: ProjectDetails | null;
  projects: ProjectDetails[];
  isLoading: boolean;
  error: string | null;
}

type ProjectAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_PROJECTS'; payload: ProjectDetails[] }
  | { type: 'SET_CURRENT_PROJECT'; payload: ProjectDetails };

const initialState: ProjectState = {
  currentProject: null,
  projects: [],
  isLoading: false,
  error: null,
};

function projectReducer(state: ProjectState, action: ProjectAction): ProjectState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload, isLoading: false };
    case 'SET_CURRENT_PROJECT':
      return { ...state, currentProject: action.payload };
    default:
      return state;
  }
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

interface ProjectProviderProps {
  children: ReactNode;
}

export function ProjectProvider({ children }: ProjectProviderProps) {
  const [state, dispatch] = useReducer(projectReducer, initialState);

  const setCurrentProject = (project: ProjectDetails) => {
    dispatch({ type: 'SET_CURRENT_PROJECT', payload: project });
  };

  const getProjectById = (projectId: string): ProjectDetails | undefined => {
    return state.projects.find(project => project.id === projectId);
  };

  const contextValue: ProjectContextType = {
    currentProject: state.currentProject,
    projects: state.projects,
    isLoading: state.isLoading,
    error: state.error,
    setCurrentProject,
    getProjectById,
  };

  return (
    <ProjectContext.Provider value={contextValue}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject(): ProjectContextType {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
}
