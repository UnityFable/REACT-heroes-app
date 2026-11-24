import { useQuery } from '@tanstack/react-query';
import { searchHeroesAction, type Options } from '../actions/search-heroes.action';

export const useSearchHeroes = (params: Options) => {
  return useQuery({
    queryKey: ['search-heroes', { params }],
    queryFn: () => searchHeroesAction(params),
    staleTime: 1000 * 60 * 5,
  });
}
