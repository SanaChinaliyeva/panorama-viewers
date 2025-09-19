import { useState, useEffect } from 'react';

interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isTouchDevice: boolean;
  screenSize: 'sm' | 'md' | 'lg' | 'xl';
  orientation: 'portrait' | 'landscape';
  pixelRatio: number;
  supportsWebGL: boolean;
  supportsTouch: boolean;
  userAgent: string;
}

export const useDeviceDetection = (): DeviceInfo => {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>(() => {
    if (typeof window === 'undefined') {
      return {
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        isTouchDevice: false,
        screenSize: 'lg',
        orientation: 'landscape',
        pixelRatio: 1,
        supportsWebGL: false,
        supportsTouch: false,
        userAgent: '',
      };
    }

    return getDeviceInfo();
  });

  useEffect(() => {
    const handleResize = () => {
      setDeviceInfo(getDeviceInfo());
    };

    const handleOrientationChange = () => {
      // Small delay to ensure dimensions are updated
      setTimeout(() => {
        setDeviceInfo(getDeviceInfo());
      }, 100);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleOrientationChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
    };
  }, []);

  return deviceInfo;
};

function getDeviceInfo(): DeviceInfo {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const userAgent = navigator.userAgent.toLowerCase();

  // Device type detection
  const isMobile = width < 768 || /android|iphone|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
  const isTablet = (width >= 768 && width < 1024) || /ipad|android(?!.*mobile)/i.test(userAgent);
  const isDesktop = width >= 1024 && !isMobile && !isTablet;

  // Touch support detection
  const supportsTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const isTouchDevice = supportsTouch || isMobile || isTablet;

  // Screen size classification
  let screenSize: 'sm' | 'md' | 'lg' | 'xl';
  if (width < 640) {
    screenSize = 'sm';
  } else if (width < 1024) {
    screenSize = 'md';
  } else if (width < 1280) {
    screenSize = 'lg';
  } else {
    screenSize = 'xl';
  }

  // Orientation
  const orientation: 'portrait' | 'landscape' = height > width ? 'portrait' : 'landscape';

  // Pixel ratio
  const pixelRatio = window.devicePixelRatio || 1;

  // WebGL support detection
  const supportsWebGL = (() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      return !!gl;
    } catch (e) {
      return false;
    }
  })();

  return {
    isMobile,
    isTablet,
    isDesktop,
    isTouchDevice,
    screenSize,
    orientation,
    pixelRatio,
    supportsWebGL,
    supportsTouch,
    userAgent: navigator.userAgent,
  };
}

// Hook for specific device checks
export const useIsMobile = (): boolean => {
  const { isMobile } = useDeviceDetection();
  return isMobile;
};

export const useIsTablet = (): boolean => {
  const { isTablet } = useDeviceDetection();
  return isTablet;
};

export const useIsDesktop = (): boolean => {
  const { isDesktop } = useDeviceDetection();
  return isDesktop;
};

export const useIsTouchDevice = (): boolean => {
  const { isTouchDevice } = useDeviceDetection();
  return isTouchDevice;
};

export const useScreenSize = (): 'sm' | 'md' | 'lg' | 'xl' => {
  const { screenSize } = useDeviceDetection();
  return screenSize;
};

export const useOrientation = (): 'portrait' | 'landscape' => {
  const { orientation } = useDeviceDetection();
  return orientation;
};

// Hook for performance optimization based on device capabilities
export const useDeviceCapabilities = () => {
  const deviceInfo = useDeviceDetection();

  const getOptimalSettings = () => {
    const { isMobile, supportsWebGL, pixelRatio } = deviceInfo;

    return {
      // Panorama quality settings
      textureResolution: isMobile ? 2048 : 4096,
      antialiasing: supportsWebGL && !isMobile,
      shadowQuality: isMobile ? 'low' : 'high',
      
      // Performance settings
      maxMarkers: isMobile ? 10 : 50,
      preloadDistance: isMobile ? 1 : 3,
      animationQuality: isMobile ? 'reduced' : 'full',
      
      // UI settings
      controlSize: isMobile ? 'large' : 'medium',
      tooltipDelay: isMobile ? 0 : 500,
      hoverEffects: !isMobile,
      
      // Image loading
      imageQuality: pixelRatio > 1 ? 'high' : 'medium',
      lazyLoadThreshold: isMobile ? 100 : 300,
    };
  };

  return {
    ...deviceInfo,
    optimalSettings: getOptimalSettings(),
  };
};
