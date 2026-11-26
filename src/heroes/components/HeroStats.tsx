import { Badge } from '@/components/ui/badge';
import { FavoriteHeroesContext } from '@/context/FavoriteHeroesContext';
import { Heart, Trophy, Users, Zap } from 'lucide-react';
import { use } from 'react';
import { useHeroesSummary } from '../hooks/useHeroesSummary';
import { HeroStatCard } from './HeroStatCard';

export const HeroStats = () => {
  const { data: summaryData } = useHeroesSummary();
  const { favoriteCount } = use(FavoriteHeroesContext);

  if (!summaryData)
    return (<div>Loading....</div>)

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <HeroStatCard title='Total de personajes' icon={<Users className="h-4 w-4 text-muted-foreground" />}>
        <div className="text-2xl font-bold">{summaryData?.totalHeroes ?? 0}</div>
        <div className="flex gap-1 mt-2">
          <Badge variant="secondary" className="text-xs">
            {summaryData?.heroCount ?? 0} Heroes
          </Badge>
          <Badge variant="destructive" className="text-xs">
            {summaryData?.villainCount ?? 0} Villanos
          </Badge>
        </div>
      </HeroStatCard>

      <HeroStatCard title='Favoritos' icon={<Heart className="h-4 w-4 text-muted-foreground" />}>
        <div className="text-2xl font-bold text-red-600" data-testid="favorite-count">{favoriteCount}</div>
        <p className="text-xs text-muted-foreground" data-testid="favorite-percentage">{((favoriteCount * 100) / (summaryData?.totalHeroes ?? 0)).toFixed(2)}% del total</p>
      </HeroStatCard>

      <HeroStatCard title='Mas Fuerte' icon={<Zap className="h-4 w-4 text-muted-foreground" />}>
        <div className="text-lg font-bold">{summaryData?.strongestHero.alias ?? ''}</div>
        <p className="text-xs text-muted-foreground">Fuerza: {summaryData?.strongestHero.strength ?? 0}/10</p>
      </HeroStatCard>

      <HeroStatCard title='Mas Inteligente' icon={<Trophy className="h-4 w-4 text-muted-foreground" />}>
        <div className="text-lg font-bold">{summaryData?.smartestHero.alias ?? ''}</div>
        <p className="text-xs text-muted-foreground">Inteligencia: {summaryData?.smartestHero.intelligence ?? 0}/10</p>
      </HeroStatCard>
    </div>
  )
}
