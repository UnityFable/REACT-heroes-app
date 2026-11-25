import type { Hero } from '@/heroes/interfaces/hero.interface';
import { fireEvent, render, screen } from '@testing-library/react';
import { use } from 'react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { FavoriteHeroesContext, FavoriteHeroesProvider } from './FavoriteHeroesContext';

const mockHero = {
  id: '1',
  name: 'batman',
} as Hero;

const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  clear: vi.fn(),
};

Object.defineProperty(window, 'localStorage', { value: localStorageMock });

const TestComponent = () => {
  const { favoriteCount, favorites, isFavorite, toggleFavorite } = use(FavoriteHeroesContext);
  return (
    <div>
      <div data-testid="favorite-count">{favoriteCount}</div>
      <div data-testid="favorite-list">{favorites.map(favorite => (<div data-testid={`hero-${favorite.id}`} key={favorite.id}> {favorite.name} </div>))}</div>

      <button data-testid="toggle-favorite" onClick={() => toggleFavorite(mockHero)}>Toogle Favorite</button>

      <div data-testid="is-favorite">
        {isFavorite(mockHero).toString()}
      </div>
    </div>
  )
};

const renderContextTest = () => {
  return render(
    <FavoriteHeroesProvider>
      <TestComponent />
    </FavoriteHeroesProvider>
  );
};

describe('FavoriteHeroesContext', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('should initialize with default values', () => {
    renderContextTest();

    expect(screen.getByTestId('favorite-count').textContent).toBe('0');
    expect(screen.getByTestId('favorite-list').children.length).toBe(0);
  });

  test('should add hero to favorites when toggleFavorite is called with a new hero', () => {
    renderContextTest();
    const button = screen.getByTestId('toggle-favorite');

    fireEvent.click(button);

    expect(screen.getByTestId('favorite-count').textContent).toBe('1');
    expect(screen.getByTestId('is-favorite').textContent).toBe('true');
    expect(screen.getByTestId('hero-1').textContent.trim()).toBe('batman');
    expect(localStorageMock.setItem).toHaveBeenCalled();
    expect(localStorageMock.setItem).toHaveBeenCalledWith('favorites', '[{"id":"1","name":"batman"}]');
  });

  test('should remove hero from favorites when toggleFavorite is called', () => {
    localStorageMock.getItem.mockReturnValue(JSON.stringify([mockHero]));

    renderContextTest();
    const button = screen.getByTestId('toggle-favorite');

    fireEvent.click(button);

    expect(screen.getByTestId('favorite-count').textContent).toBe('0');
    expect(screen.getByTestId('is-favorite').textContent).toBe('false');
    expect(screen.queryByTestId('hero-1')).toBeNull();

    expect(localStorageMock.setItem).toHaveBeenCalled();
    expect(localStorageMock.setItem).toHaveBeenCalledWith('favorites', '[]');
  });
});