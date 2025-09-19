import { apiService } from './api';
import { ProjectDetails, ProjectPhoto, ContactFormData } from '../types';

export class ProjectService {
  private cache = new Map<string, ProjectDetails>();
  private cacheExpiry = new Map<string, number>();
  private readonly CACHE_DURATION = 10 * 60 * 1000; // 10 minutes

  async getProjectById(projectId: string): Promise<ProjectDetails> {
    // Check cache first
    const cached = this.getCachedProject(projectId);
    if (cached) {
      return cached;
    }

    try {
      const response = await apiService.getProjectById(projectId);
      const project = response.data;
      
      // Cache the result
      this.setCachedProject(projectId, project);
      
      return project;
    } catch (error) {
      console.error(`Failed to fetch project ${projectId}:`, error);
      throw new Error('Failed to load project details');
    }
  }

  async getProjectPhotos(projectId: string, category?: string): Promise<ProjectPhoto[]> {
    try {
      const response = await apiService.getProjectPhotos(projectId, category);
      return response.data.data;
    } catch (error) {
      console.error(`Failed to fetch photos for project ${projectId}:`, error);
      throw new Error('Failed to load project photos');
    }
  }

  async submitContactForm(data: ContactFormData): Promise<{ referenceNumber: string }> {
    try {
      const response = await apiService.submitContactForm(data);
      return {
        referenceNumber: response.data.referenceNumber
      };
    } catch (error) {
      console.error('Failed to submit contact form:', error);
      throw new Error('Failed to submit contact form. Please try again.');
    }
  }

  private getCachedProject(projectId: string): ProjectDetails | null {
    const cached = this.cache.get(projectId);
    const expiry = this.cacheExpiry.get(projectId);
    
    if (cached && expiry && Date.now() < expiry) {
      return cached;
    }
    
    // Clean up expired cache
    this.cache.delete(projectId);
    this.cacheExpiry.delete(projectId);
    
    return null;
  }

  private setCachedProject(projectId: string, project: ProjectDetails): void {
    this.cache.set(projectId, project);
    this.cacheExpiry.set(projectId, Date.now() + this.CACHE_DURATION);
  }

  clearCache(): void {
    this.cache.clear();
    this.cacheExpiry.clear();
  }

  // Utility methods for project data processing
  formatPrice(price: number, currency: string): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  categorizePhotos(photos: ProjectPhoto[]): Record<string, ProjectPhoto[]> {
    return photos.reduce((acc, photo) => {
      const categoryId = photo.category.id;
      if (!acc[categoryId]) {
        acc[categoryId] = [];
      }
      acc[categoryId].push(photo);
      return acc;
    }, {} as Record<string, ProjectPhoto[]>);
  }

  getPhotosByCategory(photos: ProjectPhoto[], categoryId: string): ProjectPhoto[] {
    return photos.filter(photo => photo.category.id === categoryId);
  }

  preloadImages(photos: ProjectPhoto[]): Promise<PromiseSettledResult<void>[]> {
    const preloadPromises = photos.map((photo) => {
      return new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => reject(new Error(`Failed to preload image: ${photo.url}`));
        img.src = photo.thumbnailUrl; // Preload thumbnails first
      });
    });

    return Promise.allSettled(preloadPromises);
  }
}

export const projectService = new ProjectService();
