export interface Rgb {
  r: number;
  g: number;
  b: number;
}

export interface Lab {
  l: number;
  a: number;
  b: number;
}

export type PaintFinish = 'matte' | 'satin' | 'gloss' | 'semi-gloss';

export interface Colour {
  id: string;
  sku: string;
  name: string;
  collectionId: string;
  hex: string;
  rgb: Rgb;
  lab: Lab;
  lrv?: number;
  finish: PaintFinish;
  productCodes?: string[];
  tags?: string[];
  active: boolean;
  sortOrder?: number;
  coordinatingColours?: string[];
  localizedNames?: Record<string, string>;
}

export interface Collection {
  id: string;
  name: string;
  description?: string;
  season?: string;
  launchDate?: string;
  active: boolean;
  sortOrder?: number;
  colours: string[];
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
}

export interface ApiResponse<T> {
  data: T;
  meta: {
    pagination?: Pagination;
    timestamp: string;
  };
  errors?: Array<{ code: string; message: string }>;
}

export interface HealthStatus {
  status: 'ok' | 'degraded' | 'down';
  version: string;
  timestamp: string;
}
