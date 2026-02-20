import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../lib/api-client';

export function usePalettes() {
  return useQuery({
    queryKey: ['palettes'],
    queryFn: () => apiClient.getPalettes(),
    staleTime: 5 * 60 * 1000,
    select: (res) => res.data,
  });
}

export function usePalette(id: string) {
  return useQuery({
    queryKey: ['palettes', id],
    queryFn: () => apiClient.getPalette(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    select: (res) => res.data,
  });
}
