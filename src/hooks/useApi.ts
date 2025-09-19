import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '../services';
import { ContactFormData } from '../types';

export const useApiHealth = () => {
  return useQuery({
    queryKey: ['api-health'],
    queryFn: () => apiService.healthCheck(),
    refetchInterval: 5 * 60 * 1000, // Check every 5 minutes
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });
};

export const useContactForm = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ContactFormData) => apiService.submitContactForm(data),
    onSuccess: (response) => {
      // Optionally invalidate related queries
      queryClient.invalidateQueries({ queryKey: ['contact-submissions'] });
      
      // Show success notification
      console.log('Contact form submitted successfully:', response.data.referenceNumber);
    },
    onError: (error) => {
      console.error('Failed to submit contact form:', error);
    },
  });
};

export const useApiError = () => {
  const handleApiError = (error: any) => {
    let errorMessage = 'An unexpected error occurred';

    if (error?.response) {
      // Server responded with error status
      const status = error.response.status;
      const data = error.response.data;

      switch (status) {
        case 400:
          errorMessage = data?.message || 'Invalid request';
          break;
        case 401:
          errorMessage = 'Authentication required';
          break;
        case 403:
          errorMessage = 'Access denied';
          break;
        case 404:
          errorMessage = 'Resource not found';
          break;
        case 429:
          errorMessage = 'Too many requests. Please try again later.';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
        default:
          errorMessage = data?.message || `Error ${status}`;
      }
    } else if (error?.request) {
      // Network error
      errorMessage = 'Network error. Please check your connection.';
    } else {
      // Other error
      errorMessage = error?.message || errorMessage;
    }

    return {
      message: errorMessage,
      status: error?.response?.status,
      code: error?.code,
    };
  };

  return { handleApiError };
};

export const useRetryQuery = () => {
  const queryClient = useQueryClient();

  const retryQuery = (queryKey: string[]) => {
    return queryClient.invalidateQueries({ queryKey });
  };

  const retryAllQueries = () => {
    return queryClient.invalidateQueries();
  };

  return {
    retryQuery,
    retryAllQueries,
  };
};
