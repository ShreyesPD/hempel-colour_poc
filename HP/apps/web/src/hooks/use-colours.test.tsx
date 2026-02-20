import { describe, expect, it } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { useColours, useColour } from './use-colours';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

describe('useColours', () => {
  it('fetches colour list', async () => {
    const { result } = renderHook(() => useColours(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.colours).toHaveLength(4);
    expect(result.current.data?.pagination?.total).toBe(4);
  });

  it('filters by finish', async () => {
    const { result } = renderHook(
      () => useColours({ finish: 'matte' }),
      { wrapper: createWrapper() },
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(
      result.current.data?.colours.every((c) => c.finish === 'matte'),
    ).toBe(true);
  });
});

describe('useColour', () => {
  it('fetches single colour by SKU', async () => {
    const { result } = renderHook(() => useColour('HMP-2045'), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.name).toBe('Arctic Breeze');
  });
});
