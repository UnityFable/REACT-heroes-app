import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { searchHeroesAction } from '@/heroes/actions/search-heroes.action';
import { MemoryRouter } from 'react-router';
import SearchPage from './SearchPage';
import type { Hero } from '@/heroes/interfaces/hero.interface';

vi.mock('@/components/custom/CustomJumbotron', () => ({
  CustomJumbotron: () => <div data-testid="custom-jumbotron"></div>,
}));

vi.mock('@/heroes/components/HeroGrid', () => ({
  HeroGrid: ({ heroes }: { heroes: Hero[] }) => (<div data-testid="hero-grid">{heroes.map(hero => <div key={hero.id}>{hero.name}</div>)}</div>),
}));

vi.mock('./ui/SearchControls', () => ({
  SearchControls: () => (<div data-testid="search-controls"></div>),
}));

vi.mock('@/heroes/actions/search-heroes.action');
const mockSearchHeroesAction = vi.mocked(searchHeroesAction);

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });

const renderSearchPage = (initialEntries: string[] = ['/']) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <QueryClientProvider client={queryClient}>
        <SearchPage />
      </QueryClientProvider>
    </MemoryRouter>
  );
}

describe('SearchPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('should match snapshot', () => {
    const { container } = renderSearchPage();

    expect(container).toMatchSnapshot();
  });

  test('should render searchPage with default values', () => {
    renderSearchPage();

    expect(mockSearchHeroesAction).toHaveBeenCalledWith({ name: '', strength: '' });
  });

  test('should call search action with name parameter', () => {
    renderSearchPage(['/search?name=superman']);

    expect(mockSearchHeroesAction).toHaveBeenCalledWith({ name: 'superman', strength: '' });
  });

  test('should call search action with strength parameter', () => {
    renderSearchPage(['/search?strength=6']);

    expect(mockSearchHeroesAction).toHaveBeenCalledWith({ name: '', strength: '6' });
  });

  test('should call search action with name and strength parameters', () => {
    renderSearchPage(['/search?name=batman&strength=6']);

    expect(mockSearchHeroesAction).toHaveBeenCalledWith({ name: 'batman', strength: '6' });
  });

  test('should render hero grid with search results', async () => {
    const mockHeroes = [{id: '1', name: 'Clark Kent'} as Hero, {id: '2', name: 'Bruce Wayne'} as Hero];
    mockSearchHeroesAction.mockResolvedValue(mockHeroes);

    renderSearchPage();

    await waitFor(() => {
      expect(screen.getByText('Clark Kent')).toBeDefined();
      expect(screen.getByText('Bruce Wayne')).toBeDefined();
    });
  });
})