export interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  loadTime: number;
  renderTime: number;
  networkLatency: number;
}

export interface PerformanceConfig {
  sampleSize: number;
  monitorInterval: number;
  fpsThreshold: number;
  memoryThreshold: number;
}

export class PerformanceMonitor {
  private config: PerformanceConfig;
  private fpsHistory: number[] = [];
  private renderTimes: number[] = [];
  private isMonitoring = false;
  private animationFrameId?: number;
  private lastFrameTime = 0;
  // private _frameCount = 0;
  // private _monitoringStartTime = 0;

  constructor(config: Partial<PerformanceConfig> = {}) {
    this.config = {
      sampleSize: 60,
      monitorInterval: 1000,
      fpsThreshold: 30,
      memoryThreshold: 100 * 1024 * 1024, // 100MB
      ...config
    };
  }

  start(): void {
    if (this.isMonitoring) return;

    this.isMonitoring = true;
    // this._monitoringStartTime = performance.now();
    this.lastFrameTime = performance.now();
    // this._frameCount = 0;
    
    this.measureFPS();
  }

  stop(): void {
    this.isMonitoring = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  private measureFPS(): void {
    if (!this.isMonitoring) return;

    const currentTime = performance.now();
    const deltaTime = currentTime - this.lastFrameTime;
    
    if (deltaTime > 0) {
      const fps = 1000 / deltaTime;
      this.addFPSSample(fps);
    }

    this.lastFrameTime = currentTime;
    // this._frameCount++;

    this.animationFrameId = requestAnimationFrame(() => this.measureFPS());
  }

  private addFPSSample(fps: number): void {
    this.fpsHistory.push(fps);
    if (this.fpsHistory.length > this.config.sampleSize) {
      this.fpsHistory.shift();
    }
  }

  getCurrentMetrics(): PerformanceMetrics {
    return {
      fps: this.getAverageFPS(),
      memoryUsage: this.getMemoryUsage(),
      loadTime: this.getLoadTime(),
      renderTime: this.getAverageRenderTime(),
      networkLatency: this.getNetworkLatency()
    };
  }

  private getAverageFPS(): number {
    if (this.fpsHistory.length === 0) return 0;
    const sum = this.fpsHistory.reduce((a, b) => a + b, 0);
    return Math.round(sum / this.fpsHistory.length);
  }

  private getMemoryUsage(): number {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      return memory.usedJSHeapSize || 0;
    }
    return 0;
  }

  private getLoadTime(): number {
    const navigationTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigationTiming) {
      return navigationTiming.loadEventEnd - navigationTiming.fetchStart;
    }
    return 0;
  }

  private getAverageRenderTime(): number {
    if (this.renderTimes.length === 0) return 0;
    const sum = this.renderTimes.reduce((a, b) => a + b, 0);
    return sum / this.renderTimes.length;
  }

  private getNetworkLatency(): number {
    const navigationTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigationTiming) {
      return navigationTiming.responseStart - navigationTiming.requestStart;
    }
    return 0;
  }

  measureRenderTime<T>(fn: () => T): T {
    const startTime = performance.now();
    const result = fn();
    const endTime = performance.now();
    
    this.renderTimes.push(endTime - startTime);
    if (this.renderTimes.length > this.config.sampleSize) {
      this.renderTimes.shift();
    }
    
    return result;
  }

  async measureAsyncRenderTime<T>(fn: () => Promise<T>): Promise<T> {
    const startTime = performance.now();
    const result = await fn();
    const endTime = performance.now();
    
    this.renderTimes.push(endTime - startTime);
    if (this.renderTimes.length > this.config.sampleSize) {
      this.renderTimes.shift();
    }
    
    return result;
  }

  isPerformanceGood(): boolean {
    const metrics = this.getCurrentMetrics();
    return (
      metrics.fps >= this.config.fpsThreshold &&
      metrics.memoryUsage <= this.config.memoryThreshold
    );
  }

  getPerformanceReport(): {
    metrics: PerformanceMetrics;
    recommendations: string[];
    warnings: string[];
  } {
    const metrics = this.getCurrentMetrics();
    const recommendations: string[] = [];
    const warnings: string[] = [];

    // FPS analysis
    if (metrics.fps < this.config.fpsThreshold) {
      warnings.push(`Low FPS detected: ${metrics.fps} (threshold: ${this.config.fpsThreshold})`);
      recommendations.push('Consider reducing panorama quality or disabling animations');
    }

    // Memory analysis
    if (metrics.memoryUsage > this.config.memoryThreshold) {
      warnings.push(`High memory usage: ${Math.round(metrics.memoryUsage / 1024 / 1024)}MB`);
      recommendations.push('Consider clearing image cache or reducing texture resolution');
    }

    // Load time analysis
    if (metrics.loadTime > 3000) {
      warnings.push(`Slow load time: ${Math.round(metrics.loadTime)}ms`);
      recommendations.push('Consider optimizing images or implementing progressive loading');
    }

    // Network latency analysis
    if (metrics.networkLatency > 1000) {
      warnings.push(`High network latency: ${Math.round(metrics.networkLatency)}ms`);
      recommendations.push('Consider using a CDN or optimizing server response times');
    }

    return {
      metrics,
      recommendations,
      warnings
    };
  }

  // Static utility methods
  static measureExecutionTime<T>(fn: () => T): { result: T; time: number } {
    const startTime = performance.now();
    const result = fn();
    const endTime = performance.now();
    return {
      result,
      time: endTime - startTime
    };
  }

  static async measureAsyncExecutionTime<T>(fn: () => Promise<T>): Promise<{ result: T; time: number }> {
    const startTime = performance.now();
    const result = await fn();
    const endTime = performance.now();
    return {
      result,
      time: endTime - startTime
    };
  }

  static debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  }

  static throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
  ): (...args: Parameters<T>) => void {
    let inThrottle: boolean;
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }
}

// Global performance monitor instance
export const performanceMonitor = new PerformanceMonitor();

// Utility functions
export const measurePerformance = <T>(fn: () => T): { result: T; time: number } => {
  return PerformanceMonitor.measureExecutionTime(fn);
};

export const measureAsyncPerformance = async <T>(fn: () => Promise<T>): Promise<{ result: T; time: number }> => {
  return PerformanceMonitor.measureAsyncExecutionTime(fn);
};

export const debounce = <T extends (...args: any[]) => any>(func: T, wait: number) => {
  return PerformanceMonitor.debounce(func, wait);
};

export const throttle = <T extends (...args: any[]) => any>(func: T, limit: number) => {
  return PerformanceMonitor.throttle(func, limit);
};
