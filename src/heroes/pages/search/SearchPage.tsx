import { CustomBreadCrumbs } from '@/components/custom/CustomBreadCrumbs';
import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroGrid } from '@/heroes/components/HeroGrid';
import { useSearchHeroes } from '@/heroes/hooks/useSearchHeroes';
import { HeroStats } from '../../components/HeroStats';
import { SearchControls } from './ui/SearchControls';
import { useSearchParams } from 'react-router';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();

  const name = searchParams.get('name') ?? '';
  const strength = searchParams.get('strength') ?? '';

  const { data: heroes = [] } = useSearchHeroes({ name, strength });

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