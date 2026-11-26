import { CustomBreadCrumbs } from '@/components/custom/CustomBreadCrumbs';
import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { searchHeroesAction } from '@/heroes/actions/search-heroes.action';
import { HeroGrid } from '@/heroes/components/HeroGrid';
import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';
import { HeroStats } from '../../components/HeroStats';
import { SearchControls } from './ui/SearchControls';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();

  const name = searchParams.get('name') ?? '';
  const strength = searchParams.get('strength') ?? '';

  const { data: heroes = [] } = useQuery({
    queryKey: ['search-heroes', { name, strength }],
    queryFn: () => searchHeroesAction({name, strength}),
    staleTime: 1000 * 60 * 5,
  });

  return (
    <>
      <CustomJumbotron
        title='Busqueda de SuperHéroes' description='Descubre, explora y administra tus superhéroes y villanos favoritos' />

      <CustomBreadCrumbs
        currentPage='Buscador de Héroes'
      />

      <HeroStats />

      <SearchControls />

      <HeroGrid heroes={heroes} />
    </>
  )
}

export default SearchPage;