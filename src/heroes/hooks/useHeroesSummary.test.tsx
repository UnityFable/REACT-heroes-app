import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import type { PropsWithChildren } from 'react';
import { describe, expect, test, vi } from 'vitest';

import { getHeroesSummaryAction } from '../actions/get-heroes-summary.action';
import type { HeroesSummaryResponse } from '../interfaces/heroes-summary.response';
import { useHeroesSummary } from './useHeroesSummary';

vi.mock('../actions/get-heroes-summary.action', () => ({
  getHeroesSummaryAction: vi.fn(),
}));

const mockGetHeroesSummaryAction = vi.mocked(getHeroesSummaryAction);

const tanstackCustomProvider = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      }
    }
  });

  return ({ children }: PropsWithChildren) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}

describe('UseHeroesSummary', () => {
  const mockSummaryData = {
    totalHeroes: 25,
    strongestHero: { id: '1' },
    smartestHero: { id: '2' },
    heroCount: 18,
    villainCount: 7
  } as HeroesSummaryResponse;

  mockGetHeroesSummaryAction.mockResolvedValue(mockSummaryData);

  test('should return the initial state (isLoading)', () => {
    const { result } = renderHook(useHeroesSummary, {
      wrapper: tanstackCustomProvider(),
    });

    expect(result.current.isLoading).toBeTruthy();
    expect(result.current.isError).toBe(false);
    expect(result.current.data).toBeUndefined();
  });

  test('should return success state with data when API call succeeds', async () => {
    const { result } = renderHook(useHeroesSummary, {
      wrapper: tanstackCustomProvider(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.isError).toBe(false);
    expect(result.current.data).not.toBeUndefined();
    expect(mockGetHeroesSummaryAction).toHaveBeenCalled();
  });

  test('should return error state when API call fails', async () => {
    const mockError = new Error('Failed to fetch the data');
    mockGetHeroesSummaryAction.mockRejectedValue(mockError);

    const { result } = renderHook(useHeroesSummary, {
      wrapper: tanstackCustomProvider(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });

    expect(result.current.error).toBeDefined();
    expect(result.current.isLoading).toBe(false);
    expect(mockGetHeroesSummaryAction).toHaveBeenCalled();
  });
})