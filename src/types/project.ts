export interface ProjectPhoto {
  id: string;
  url: string;
  thumbnailUrl: string;
  title: string;
  description?: string;
  category: PhotoCategory;
  captureDate: string;
  tags?: string[];
}

export interface PhotoCategory {
  id: string;
  name: string;
  description?: string;
  order: number;
}

export interface ProjectFeature {
  id: string;
  name: string;
  description: string;
  icon?: string;
}

export interface ProjectDetails {
  id: string;
  name: string;
  description: string;
  location: {
    address: string;
    city: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  developer: {
    name: string;
    logo?: string;
    website?: string;
  };
  pricing: {
    startingPrice: number;
    currency: string;
    priceRange?: {
      min: number;
      max: number;
    };
  };
  features: ProjectFeature[];
  specifications: {
    totalUnits: number;
    floors: number;
    completionDate: string;
    unitTypes: string[];
  };
  photos: ProjectPhoto[];
  panoramas: string[]; // Array of panorama IDs
  contactInfo: {
    phone: string;
    email: string;
    salesOffice?: {
      address: string;
      hours: string;
    };
  };
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  interestedIn?: string;
  preferredContactMethod: 'email' | 'phone' | 'whatsapp';
  projectId?: string;
}

export interface ProjectContextType {
  currentProject: ProjectDetails | null;
  projects: ProjectDetails[];
  isLoading: boolean;
  error: string | null;
  setCurrentProject: (project: ProjectDetails) => void;
  getProjectById: (projectId: string) => ProjectDetails | undefined;
}
