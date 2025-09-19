import axios, { AxiosResponse } from 'axios';
import { 
  ApiResponse, 
  PaginatedResponse, 
  ContactFormData, 
  ContactSubmissionResponse,
  PanoramaData,
  ProjectDetails
} from '../types';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for authentication
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('auth_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API functions
export const apiService = {
  // Panorama endpoints
  async getAllPanoramas(): Promise<ApiResponse<PanoramaData[]>> {
    const response = await api.get<ApiResponse<PanoramaData[]>>('/panoramas');
    return response.data;
  },

  async getPanoramaById(panoramaId: string): Promise<ApiResponse<PanoramaData>> {
    const response = await api.get<ApiResponse<PanoramaData>>(`/panoramas/${panoramaId}`);
    return response.data;
  },

  // Project endpoints
  async getProjectById(projectId: string): Promise<ApiResponse<ProjectDetails>> {
    const response = await api.get<ApiResponse<ProjectDetails>>(`/projects/${projectId}`);
    return response.data;
  },

  async getProjectPhotos(
    projectId: string, 
    category?: string
  ): Promise<ApiResponse<PaginatedResponse<any>>> {
    const params = category ? { category } : {};
    const response = await api.get<ApiResponse<PaginatedResponse<any>>>(
      `/projects/${projectId}/photos`,
      { params }
    );
    return response.data;
  },

  // Contact form submission
  async submitContactForm(data: ContactFormData): Promise<ApiResponse<ContactSubmissionResponse>> {
    const response = await api.post<ApiResponse<ContactSubmissionResponse>>('/contact', data);
    return response.data;
  },

  // Health check
  async healthCheck(): Promise<ApiResponse<{ status: string; timestamp: string }>> {
    const response = await api.get<ApiResponse<{ status: string; timestamp: string }>>('/health');
    return response.data;
  },
};

export default api;
