export interface ImageLoadOptions {
  quality?: 'low' | 'medium' | 'high';
  progressive?: boolean;
  timeout?: number;
  retries?: number;
}

export interface ImageLoadResult {
  success: boolean;
  image?: HTMLImageElement;
  error?: string;
  loadTime: number;
}

export class ImageLoader {
  private static cache = new Map<string, HTMLImageElement>();
  private static loadingPromises = new Map<string, Promise<ImageLoadResult>>();

  static async loadImage(
    src: string, 
    options: ImageLoadOptions = {}
  ): Promise<ImageLoadResult> {
    const startTime = Date.now();
    const {
      timeout = 10000,
      retries = 2,
      progressive = true
    } = options;

    // Check cache first
    const cached = this.cache.get(src);
    if (cached && cached.complete) {
      return {
        success: true,
        image: cached,
        loadTime: 0 // Cached, so no load time
      };
    }

    // Check if already loading
    const existingPromise = this.loadingPromises.get(src);
    if (existingPromise) {
      return existingPromise;
    }

    // Create new loading promise
    const loadPromise = this.createLoadPromise(src, timeout, retries, progressive, startTime);
    this.loadingPromises.set(src, loadPromise);

    try {
      const result = await loadPromise;
      
      // Cache successful loads
      if (result.success && result.image) {
        this.cache.set(src, result.image);
      }
      
      return result;
    } finally {
      this.loadingPromises.delete(src);
    }
  }

  private static createLoadPromise(
    src: string,
    timeout: number,
    retries: number,
    _progressive: boolean,
    startTime: number
  ): Promise<ImageLoadResult> {
    return new Promise((resolve) => {
      let attempts = 0;
      
      const attemptLoad = () => {
        attempts++;
        const img = new Image();
        
        // Enable cross-origin for external images
        if (src.startsWith('http')) {
          img.crossOrigin = 'anonymous';
        }

        const timeoutId = setTimeout(() => {
          img.src = ''; // Cancel loading
          
          if (attempts < retries) {
            setTimeout(attemptLoad, Math.min(1000 * attempts, 5000));
          } else {
            resolve({
              success: false,
              error: `Timeout after ${timeout}ms`,
              loadTime: Date.now() - startTime
            });
          }
        }, timeout);

        img.onload = () => {
          clearTimeout(timeoutId);
          resolve({
            success: true,
            image: img,
            loadTime: Date.now() - startTime
          });
        };

        img.onerror = () => {
          clearTimeout(timeoutId);
          
          if (attempts < retries) {
            setTimeout(attemptLoad, Math.min(1000 * attempts, 5000));
          } else {
            resolve({
              success: false,
              error: 'Failed to load image',
              loadTime: Date.now() - startTime
            });
          }
        };

        img.src = src;
      };

      attemptLoad();
    });
  }

  static preloadImages(urls: string[], options: ImageLoadOptions = {}): Promise<ImageLoadResult[]> {
    const promises = urls.map(url => this.loadImage(url, options));
    return Promise.all(promises);
  }

  static createProgressiveLoader(
    lowResSrc: string,
    highResSrc: string,
    onLowResLoad?: (img: HTMLImageElement) => void,
    onHighResLoad?: (img: HTMLImageElement) => void
  ): Promise<{ lowRes?: HTMLImageElement; highRes?: HTMLImageElement }> {
    return new Promise(async (resolve) => {
      const result: { lowRes?: HTMLImageElement; highRes?: HTMLImageElement } = {};

      // Load low-res first
      const lowResResult = await this.loadImage(lowResSrc, { timeout: 5000 });
      if (lowResResult.success && lowResResult.image) {
        result.lowRes = lowResResult.image;
        onLowResLoad?.(lowResResult.image);
      }

      // Then load high-res
      const highResResult = await this.loadImage(highResSrc, { timeout: 15000 });
      if (highResResult.success && highResResult.image) {
        result.highRes = highResResult.image;
        onHighResLoad?.(highResResult.image);
      }

      resolve(result);
    });
  }

  static clearCache(): void {
    this.cache.clear();
    this.loadingPromises.clear();
  }

  static getCacheSize(): number {
    return this.cache.size;
  }

  static getCachedImage(src: string): HTMLImageElement | undefined {
    return this.cache.get(src);
  }

  static generateThumbnail(
    img: HTMLImageElement, 
    maxWidth: number = 300, 
    maxHeight: number = 200,
    quality: number = 0.8
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          reject(new Error('Canvas context not available'));
          return;
        }

        // Calculate dimensions maintaining aspect ratio
        const ratio = Math.min(maxWidth / img.width, maxHeight / img.height);
        const width = img.width * ratio;
        const height = img.height * ratio;

        canvas.width = width;
        canvas.height = height;

        // Draw and compress
        ctx.drawImage(img, 0, 0, width, height);
        const thumbnail = canvas.toDataURL('image/jpeg', quality);
        
        resolve(thumbnail);
      } catch (error) {
        reject(error);
      }
    });
  }
}

// Utility functions
export const preloadImage = (src: string): Promise<ImageLoadResult> => {
  return ImageLoader.loadImage(src);
};

export const preloadImages = (urls: string[]): Promise<ImageLoadResult[]> => {
  return ImageLoader.preloadImages(urls);
};

export const createProgressiveImageLoader = (
  lowResSrc: string,
  highResSrc: string
) => {
  return ImageLoader.createProgressiveLoader(lowResSrc, highResSrc);
};
