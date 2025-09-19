export const deviceHelpers = {
  // Device detection
  isMobile(): boolean {
    return window.innerWidth < 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  },

  isTablet(): boolean {
    return (window.innerWidth >= 768 && window.innerWidth < 1024) || /iPad/i.test(navigator.userAgent);
  },

  isDesktop(): boolean {
    return window.innerWidth >= 1024 && !this.isMobile() && !this.isTablet();
  },

  isTouchDevice(): boolean {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  },

  // Browser detection
  getBrowser(): string {
    const userAgent = navigator.userAgent.toLowerCase();
    
    if (userAgent.includes('chrome')) return 'chrome';
    if (userAgent.includes('firefox')) return 'firefox';
    if (userAgent.includes('safari') && !userAgent.includes('chrome')) return 'safari';
    if (userAgent.includes('edge')) return 'edge';
    if (userAgent.includes('opera')) return 'opera';
    
    return 'unknown';
  },

  // Feature detection
  supportsWebGL(): boolean {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      return !!gl;
    } catch (e) {
      return false;
    }
  },

  supportsWebGL2(): boolean {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2');
      return !!gl;
    } catch (e) {
      return false;
    }
  },

  supportsIntersectionObserver(): boolean {
    return 'IntersectionObserver' in window;
  },

  supportsResizeObserver(): boolean {
    return 'ResizeObserver' in window;
  },

  supportsServiceWorker(): boolean {
    return 'serviceWorker' in navigator;
  },

  supportsLocalStorage(): boolean {
    try {
      const test = '__localStorage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch (e) {
      return false;
    }
  },

  // Performance helpers
  getDevicePixelRatio(): number {
    return window.devicePixelRatio || 1;
  },

  getScreenResolution(): { width: number; height: number } {
    return {
      width: window.screen.width,
      height: window.screen.height
    };
  },

  getViewportSize(): { width: number; height: number } {
    return {
      width: window.innerWidth,
      height: window.innerHeight
    };
  },

  // Memory and performance
  getMemoryInfo(): { used?: number; total?: number; limit?: number } {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      return {
        used: memory.usedJSHeapSize,
        total: memory.totalJSHeapSize,
        limit: memory.jsHeapSizeLimit
      };
    }
    return {};
  },

  getConnectionInfo(): {
    effectiveType?: string;
    downlink?: number;
    rtt?: number;
    saveData?: boolean;
  } {
    const connection = (navigator as any).connection || (navigator as any).mozConnection || (navigator as any).webkitConnection;
    
    if (connection) {
      return {
        effectiveType: connection.effectiveType,
        downlink: connection.downlink,
        rtt: connection.rtt,
        saveData: connection.saveData
      };
    }
    
    return {};
  },

  // Orientation and motion
  getOrientation(): 'portrait' | 'landscape' {
    return window.innerHeight > window.innerWidth ? 'portrait' : 'landscape';
  },

  supportsDeviceMotion(): boolean {
    return 'DeviceMotionEvent' in window;
  },

  supportsDeviceOrientation(): boolean {
    return 'DeviceOrientationEvent' in window;
  },

  // Optimal settings based on device
  getOptimalPanoramaSettings(): {
    textureSize: number;
    antialiasing: boolean;
    shadowQuality: 'low' | 'medium' | 'high';
    renderDistance: number;
    maxMarkers: number;
  } {
    const isMobile = this.isMobile();
    const isLowEnd = this.isLowEndDevice();
    const supportsWebGL2 = this.supportsWebGL2();

    return {
      textureSize: isLowEnd ? 1024 : isMobile ? 2048 : 4096,
      antialiasing: !isMobile && !isLowEnd && supportsWebGL2,
      shadowQuality: isLowEnd ? 'low' : isMobile ? 'medium' : 'high',
      renderDistance: isLowEnd ? 50 : isMobile ? 100 : 200,
      maxMarkers: isLowEnd ? 5 : isMobile ? 10 : 50
    };
  },

  isLowEndDevice(): boolean {
    const memory = this.getMemoryInfo();
    const connection = this.getConnectionInfo();
    
    // Consider device low-end if:
    // - Memory limit is less than 1GB
    // - Connection is slow (2G or slow 3G)
    // - Device pixel ratio is 1 (older devices)
    
    const hasLowMemory = memory.limit && memory.limit < 1024 * 1024 * 1024;
    const hasSlowConnection = connection.effectiveType === '2g' || connection.effectiveType === 'slow-2g';
    const hasLowDPI = this.getDevicePixelRatio() <= 1;
    const isOldMobile = this.isMobile() && hasLowDPI;

    return hasLowMemory || hasSlowConnection || isOldMobile;
  },

  // Utility functions
  debounceResize(callback: () => void, delay: number = 250): () => void {
    let timeoutId: NodeJS.Timeout;
    
    return () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(callback, delay);
    };
  },

  throttleScroll(callback: () => void, delay: number = 16): () => void {
    let isThrottled = false;
    
    return () => {
      if (!isThrottled) {
        callback();
        isThrottled = true;
        setTimeout(() => {
          isThrottled = false;
        }, delay);
      }
    };
  },

  // Prefers reduced motion check
  prefersReducedMotion(): boolean {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  },

  // Color scheme preference
  prefersDarkMode(): boolean {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  },

  // High contrast preference
  prefersHighContrast(): boolean {
    return window.matchMedia('(prefers-contrast: high)').matches;
  }
};

export default deviceHelpers;
