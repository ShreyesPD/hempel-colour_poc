import { API_PATHS } from '@hempel/shared/constants';
import type {
  ApiResponse,
  Colour,
  Collection,
  HealthStatus,
} from '@hempel/shared/types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api/v1';

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const url = path.startsWith('http')
    ? path
    : `${BASE_URL}${path.replace('/api/v1', '')}`;
  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new ApiError(
      response.status,
      `Request failed: ${response.statusText}`,
    );
  }

  return response.json() as Promise<T>;
}

export interface ColourQueryParams {
  family?: string;
  collection?: string;
  finish?: string;
  page?: number;
  limit?: number;
}

export const apiClient = {
  health: () => request<HealthStatus>(API_PATHS.HEALTH),

  getPalettes: () => request<ApiResponse<Collection[]>>(API_PATHS.PALETTES),

  getPalette: (id: string) =>
    request<ApiResponse<Collection & { colours: Colour[] }>>(
      `${API_PATHS.PALETTES}/${id}`,
    ),

  getColours: (params?: ColourQueryParams) => {
    const searchParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined) searchParams.set(key, String(val));
      });
    }
    const qs = searchParams.toString();
    return request<ApiResponse<Colour[]>>(
      qs ? `${API_PATHS.COLOURS}?${qs}` : API_PATHS.COLOURS,
    );
  },

  getColour: (id: string) =>
    request<ApiResponse<Colour>>(`${API_PATHS.COLOURS}/${id}`),
};
