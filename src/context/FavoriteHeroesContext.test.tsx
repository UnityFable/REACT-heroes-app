import type { Hero } from '@/heroes/interfaces/hero.interface';
import { fireEvent, render, screen } from '@testing-library/react';
import { use } from 'react';
import { beforeEach, describe, expect, test } from 'vitest';
import { FavoriteHeroesContext, FavoriteHeroesProvider } from './FavoriteHeroesContext';

const mockHero = {
  id: '1',
  name: 'batman',
} as Hero;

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
    localStorage.clear();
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
    expect(localStorage.getItem('favorites')).toBe('[{"id":"1","name":"batman"}]');
  });

  test('should remove hero from favorites when toggleFavorite is called', () => {
    localStorage.setItem('favorites', JSON.stringify([mockHero]));

    renderContextTest();
    const button = screen.getByTestId('toggle-favorite');

    fireEvent.click(button);

    expect(screen.getByTestId('favorite-count').textContent).toBe('0');
    expect(screen.getByTestId('is-favorite').textContent).toBe('false');
    expect(screen.queryByTestId('hero-1')).toBeNull();
    expect(localStorage.getItem('favorites')).toBe('[]');
  });
});