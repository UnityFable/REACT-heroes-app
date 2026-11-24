import { BASE_URL, heroApi } from '../api/hero.api';
import type { Hero } from '../interfaces/hero.interface';

export interface Options {
  name?: string;
  team?: string;
  category?: string;
  universe?: string;
  status?: string;
  strength?: string;
}

export const searchHeroesAction = async ({ name, team, category, universe, status, strength }: Options): Promise<Hero[]> => {

  if (!name && !team && !category && !universe && !status && !strength) {
    return [];
  }

  const { data } = await heroApi.get<Hero[]>('/search', {
    params: {
      name,
      team,
      category,
      universe,
      status,
      strength,
    },
  });

  const heroes = data.map(hero => ({
    ...hero,
    image: `${BASE_URL}/images/${hero.image}`,
  }));

  return heroes;
};