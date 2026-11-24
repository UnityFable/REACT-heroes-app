import type { Hero } from '@/heroes/interfaces/hero.interface';
import { createContext, useEffect, useState, type PropsWithChildren } from 'react';

interface FavoriteHeroesContext {
  favorites: Hero[];
  favoriteCount: number;

  isFavorite: (hero: Hero) => boolean;
  toggleFavorite: (hero: Hero) => void;
}

export const FavoriteHeroesContext = createContext<FavoriteHeroesContext>({} as FavoriteHeroesContext);

const getFavoritesFromLocalStorage = (): Hero[] => {
  const favorites = localStorage.getItem('favorites');
  return favorites ? JSON.parse(favorites) : [];
};

export const FavoriteHeroesProvider = ({ children }: PropsWithChildren) => {
  const [favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage());

  const toggleFavorite = (hero: Hero) => {
    const heroExists = favorites.find(f => f.id === hero.id);
    if (heroExists) {
      setFavorites(favorites.filter(f => f.id !== hero.id));
      return
    }
    
    setFavorites([...favorites, hero]);
  };

  const isFavorite = (hero: Hero): boolean => {
    return favorites.some(f => f.id === hero.id);
  };

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  return (
    <FavoriteHeroesContext value={{
      favorites,
      favoriteCount: favorites.length,
      isFavorite: isFavorite,
      toggleFavorite: toggleFavorite,
    }}>
      {children}
    </FavoriteHeroesContext>
  )
}

