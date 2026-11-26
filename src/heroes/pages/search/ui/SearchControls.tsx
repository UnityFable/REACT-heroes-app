import { Accordion, AccordionContent, AccordionItem } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Filter, Grid, Plus, Search, SortAsc } from 'lucide-react';
import React, { useRef } from 'react';
import { useSearchParams } from 'react-router';

export const SearchControls = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const inputRef = useRef<HTMLInputElement>(null);

  const activeAccordion = searchParams.get('active-accordion') ?? '';
  const selectedStrength = Number(searchParams.get('strength') ?? '0');

  const setQueryParams = (name: string, value: string) => {
    setSearchParams(prev => {
      prev.set(name, value);
      return prev;
    });
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      setQueryParams('name', inputRef.current?.value ?? '');
    }
  };

  const handleSliderValueChange = (value: number | readonly number[]) => {
    if (typeof value === 'number') return 0;

    setQueryParams('strength', value[0].toString());
  }

  return (
    <>
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            ref={inputRef}
            placeholder="Busca héroes, villanos, poderes, equipos..."
            className="bg-white pl-12 h-12 text-lg"
            onKeyDown={handleKeyDown}
            defaultValue={searchParams.get('name') || ''}
          />
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <Button
            variant={activeAccordion === 'advanced-filters' ? 'default' : "outline"}
            className="h-12"
            onClick={() => {
              if (activeAccordion === 'advanced-filters') {
                setSearchParams(prev => {
                  prev.delete('active-accordion');
                  return prev;
                })
                return;
              }
              setQueryParams('active-accordion', 'advanced-filters');
            }}
          >
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>

          <Button variant="outline" className="h-12">
            <SortAsc className="h-4 w-4 mr-2" />
            Ordenar por nombre
          </Button>

          <Button variant="outline" className="h-12">
            <Grid className="h-4 w-4" />
          </Button>

          <Button className="h-12">
            <Plus className="h-4 w-4 mr-2" />
            Agregar personaje
          </Button>
        </div>
      </div>

      <Accordion data-testid="accordion" value={[activeAccordion]}>
        <AccordionItem value="advanced-filters">
          <AccordionContent>
            <div className="bg-white rounded-lg p-6 mb-8 shadow-sm border">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold">Filtros Avanzados</h3>
                <Button variant="ghost">Limpiar</Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Equipo</label>
                  <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    Todos los equipos
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Categorias</label>
                  <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    Todas las categorias
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Universo</label>
                  <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    Todos los universos
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Estado</label>
                  <div className="h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                    Todos los estados
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <label className="text-sm font-medium">Fuerza Minima: {selectedStrength}/10</label>
                <Slider value={[selectedStrength]} onValueChange={handleSliderValueChange} max={10} step={1} />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>


    </>

  )
}
