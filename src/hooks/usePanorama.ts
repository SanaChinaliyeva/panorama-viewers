import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { panoramaService } from '../services';
import { PanoramaData } from '../types';

export const usePanoramas = () => {
  return useQuery({
    queryKey: ['panoramas'],
    queryFn: () => panoramaService.getAllPanoramas(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const usePanorama = (panoramaId: string) => {
  return useQuery({
    queryKey: ['panorama', panoramaId],
    queryFn: () => panoramaService.getPanoramaById(panoramaId),
    enabled: !!panoramaId,
    staleTime: 5 * 60 * 1000,
    cacheTime: 10 * 60 * 1000,
  });
};

export const usePreloadPanorama = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (panorama: PanoramaData) => {
      // Preload the panorama image
      await panoramaService.preloadPanorama(panorama.imageUrl);
      
      // Preload adjacent panoramas
      await panoramaService.preloadAdjacentPanoramas(panorama);
      
      return panorama;
    },
    onSuccess: (panorama) => {
      // Update cache with preloaded panorama
      queryClient.setQueryData(['panorama', panorama.id], panorama);
    },
  });
};

export const usePanoramaNavigation = () => {
  const queryClient = useQueryClient();

  const navigateToPanorama = async (panoramaId: string) => {
    // Prefetch the target panorama
    await queryClient.prefetchQuery({
      queryKey: ['panorama', panoramaId],
      queryFn: () => panoramaService.getPanoramaById(panoramaId),
      staleTime: 5 * 60 * 1000,
    });

    return panoramaId;
  };

  const preloadAdjacentPanoramas = async (currentPanorama: PanoramaData) => {
    const navigationMarkers = currentPanorama.markers.filter(
      marker => marker.type === 'navigation' && marker.targetPanoramaId
    );

    const preloadPromises = navigationMarkers.map(marker => {
      if (marker.targetPanoramaId) {
        return queryClient.prefetchQuery({
          queryKey: ['panorama', marker.targetPanoramaId],
          queryFn: () => panoramaService.getPanoramaById(marker.targetPanoramaId!),
          staleTime: 5 * 60 * 1000,
        });
      }
      return Promise.resolve();
    });

    await Promise.allSettled(preloadPromises);
  };

  return {
    navigateToPanorama,
    preloadAdjacentPanoramas,
  };
};
