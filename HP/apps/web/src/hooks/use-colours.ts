import { useQuery } from '@tanstack/react-query';
import { apiClient, type ColourQueryParams } from '../lib/api-client';

export function useColours(params?: ColourQueryParams) {
  return useQuery({
    queryKey: ['colours', params],
    queryFn: () => apiClient.getColours(params),
    staleTime: 5 * 60 * 1000,
    select: (res) => ({
      colours: res.data,
      pagination: res.meta.pagination,
    }),
  });
}

export function useColour(id: string) {
  return useQuery({
    queryKey: ['colours', id],
    queryFn: () => apiClient.getColour(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    select: (res) => res.data,
  });
}
