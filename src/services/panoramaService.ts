import { apiService } from './api';
import { PanoramaData } from '../types';

export class PanoramaService {
  private cache = new Map<string, PanoramaData>();
  private cacheExpiry = new Map<string, number>();
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  async getAllPanoramas(): Promise<PanoramaData[]> {
    try {
      const response = await apiService.getAllPanoramas();
      return response.data;
    } catch (error) {
      console.error('Failed to fetch panoramas:', error);
      throw new Error('Failed to load panoramas');
    }
  }

  async getPanoramaById(panoramaId: string): Promise<PanoramaData> {
    // Check cache first
    const cached = this.getCachedPanorama(panoramaId);
    if (cached) {
      return cached;
    }

    try {
      const response = await apiService.getPanoramaById(panoramaId);
      const panorama = response.data;
      
      // Cache the result
      this.setCachedPanorama(panoramaId, panorama);
      
      return panorama;
    } catch (error) {
      console.error(`Failed to fetch panorama ${panoramaId}:`, error);
      throw new Error('Failed to load panorama');
    }
  }

  private getCachedPanorama(panoramaId: string): PanoramaData | null {
    const cached = this.cache.get(panoramaId);
    const expiry = this.cacheExpiry.get(panoramaId);
    
    if (cached && expiry && Date.now() < expiry) {
      return cached;
    }
    
    // Clean up expired cache
    this.cache.delete(panoramaId);
    this.cacheExpiry.delete(panoramaId);
    
    return null;
  }

  private setCachedPanorama(panoramaId: string, panorama: PanoramaData): void {
    this.cache.set(panoramaId, panorama);
    this.cacheExpiry.set(panoramaId, Date.now() + this.CACHE_DURATION);
  }

  clearCache(): void {
    this.cache.clear();
    this.cacheExpiry.clear();
  }

  preloadPanorama(imageUrl: string): Promise<void> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Failed to preload image'));
      img.src = imageUrl;
    });
  }

  async preloadAdjacentPanoramas(currentPanorama: PanoramaData): Promise<void> {
    const preloadPromises: Promise<void>[] = [];
    
    currentPanorama.markers.forEach((marker) => {
      if (marker.targetPanoramaId && marker.type === 'navigation') {
        const preloadPromise = this.getPanoramaById(marker.targetPanoramaId)
          .then((panorama) => this.preloadPanorama(panorama.imageUrl))
          .catch((error) => {
            console.warn(`Failed to preload panorama ${marker.targetPanoramaId}:`, error);
          });
        
        preloadPromises.push(preloadPromise);
      }
    });

    await Promise.allSettled(preloadPromises);
  }
}

export const panoramaService = new PanoramaService();
