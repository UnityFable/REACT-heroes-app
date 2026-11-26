import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';

import { FavoriteHeroesProvider } from '@/context/FavoriteHeroesContext';
import { useHeroesSummary } from '../hooks/useHeroesSummary';
import type { HeroesSummaryResponse } from '../interfaces/heroes-summary.response';
import { HeroStats } from './HeroStats';

vi.mock('../hooks/useHeroesSummary');
const mockUseHeroesSummary = vi.mocked(useHeroesSummary);

const mockHero = {
  "id": "1",
  "name": "Clark Kent",
  "slug": "clark-kent",
  "alias": "Superman",
  "powers": [
    "Súper fuerza",
    "Vuelo",
    "Visión de calor",
    "Visión de rayos X",
    "Invulnerabilidad",
    "Súper velocidad"
  ],
  "description": "El Último Hijo de Krypton, protector de la Tierra y símbolo de esperanza para toda la humanidad.",
  "strength": 10,
  "intelligence": 8,
  "speed": 9,
  "durability": 10,
  "team": "Liga de la Justicia",
  "image": "1.jpeg",
  "firstAppearance": "1938",
  "status": "Active",
  "category": "Hero",
  "universe": "DC"
};

const mockSummaryData = {
  "totalHeroes": 25,
  "strongestHero": mockHero,
  "smartestHero": {
    "id": "2",
    "name": "Bruce Wayne",
    "slug": "bruce-wayne",
    "alias": "Batman",
    "powers": [
      "Artes marciales",
      "Habilidades de detective",
      "Tecnología avanzada",
      "Sigilo",
      "Genio táctico"
    ],
    "description": "El Caballero Oscuro de Ciudad Gótica, que utiliza el miedo como arma contra el crimen y la corrupción.",
    "strength": 6,
    "intelligence": 10,
    "speed": 6,
    "durability": 7,
    "team": "Liga de la Justicia",
    "image": "2.jpeg",
    "firstAppearance": "1939",
    "status": "Active",
    "category": "Hero",
    "universe": "DC"
  },
  "heroCount": 18,
  "villainCount": 7
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    }
  }
})

const renderHeroStats = (mockData?: Partial<HeroesSummaryResponse>) => {
  if (mockData) {
    mockUseHeroesSummary.mockReturnValue({
      data: mockData,
    } as unknown as ReturnType<typeof useHeroesSummary>);
  } else {
    mockUseHeroesSummary.mockReturnValue({
      data: undefined,
    } as unknown as ReturnType<typeof useHeroesSummary>);
  }

  return render(
    <QueryClientProvider client={queryClient}>
      <FavoriteHeroesProvider>
        <HeroStats />
      </FavoriteHeroesProvider>
    </QueryClientProvider>
  )
};

describe('HeroStats', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('should render component with default values', () => {
    const { container } = renderHeroStats();

    expect(screen.getByText('Loading....')).toBeDefined();
    expect(container).toMatchSnapshot();
  });

  test('should render HeroStats with mock data', () => {
    const { container } = renderHeroStats(mockSummaryData);

    expect(container).toMatchSnapshot();
    expect(screen.getByText('Total de personajes')).toBeDefined();
    expect(screen.getByText('Favoritos')).toBeDefined();
    expect(screen.getByText('Mas Fuerte')).toBeDefined();
  });

  test('should change the percentage of favorites when a hero is added to favorites', () => {
    localStorage.setItem('favorites', JSON.stringify([mockHero]));

    renderHeroStats(mockSummaryData);

    const favoritePercentageElement = screen.getByTestId('favorite-percentage');
    expect(favoritePercentageElement.innerHTML).toContain('4.00%');
    
    const favoriteCountElement = screen.getByTestId('favorite-count');
    expect(favoriteCountElement.innerHTML).toContain('1');
  });
})