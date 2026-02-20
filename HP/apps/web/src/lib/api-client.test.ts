import { describe, expect, it } from 'vitest';
import { apiClient, ApiError } from './api-client';
import { server } from '../test/mocks/server';
import { http, HttpResponse } from 'msw';

describe('apiClient', () => {
  it('fetches health status', async () => {
    const result = await apiClient.health();
    expect(result).toEqual({ status: 'ok', version: '0.1.0', timestamp: expect.any(String) });
  });

  it('throws ApiError on non-ok response', async () => {
    server.use(
      http.get('*/health', () => {
        return new HttpResponse(null, { status: 503 });
      }),
    );

    await expect(apiClient.health()).rejects.toThrow(ApiError);
  });
});
