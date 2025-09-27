'use client';

import { useState, useEffect, useMemo, useTransition } from 'react';
import { Input } from '@/components/ui/input';
import { SearchIcon, Loader2 } from 'lucide-react';
import FlexSearch from 'flexsearch';
import type { Dinosaur } from '@/lib/types';
import { DinoCard } from './DinoCard';

interface SearchableDino {
  id: number;
  name: string;
  description: string;
}

interface Props {
  dinosaurs: Dinosaur[];
}

export function Search({ dinosaurs }: Props) {
  const [index, setIndex] = useState<FlexSearch.Document<SearchableDino, true> | null>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Dinosaur[]>(dinosaurs);
  const [isPending, startTransition] = useTransition();

  const dinoMap = useMemo(() => {
    return new Map(dinosaurs.map(dino => [dino.id, dino]));
  }, [dinosaurs]);

  useEffect(() => {
    const searchIndex = new FlexSearch.Document<SearchableDino, true>({
      document: {
        id: 'id',
        index: ['name', 'description'],
      },
      tokenize: 'forward',
    });
    dinosaurs.forEach(dino => searchIndex.add(dino as SearchableDino));
    setIndex(searchIndex);
  }, [dinosaurs]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);

    startTransition(() => {
      if (!newQuery.trim() || !index) {
        setResults(dinosaurs);
        return;
      }

      const searchResults = index.search(newQuery, { enrich: true });
      const foundIds = new Set<number>();

      searchResults.forEach(res => {
        res.result.forEach(doc => {
          foundIds.add(doc.id as number);
        });
      });

      const matchedDinos = Array.from(foundIds)
        .map(id => dinoMap.get(id))
        .filter((dino): dino is Dinosaur => !!dino);

      setResults(matchedDinos);
    });
  };
  
  const displayDinos = query.trim() ? results : dinosaurs;

  return (
    <div className="space-y-8" id="search-section">
      <div className="relative max-w-2xl mx-auto">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Cari Stegosaurus, Triceratops, dll..."
          className="w-full pl-12 py-6 text-lg rounded-full"
          onChange={handleSearch}
          value={query}
        />
        {isPending && <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 animate-spin text-muted-foreground" />}
      </div>
      
      {displayDinos.length === 0 && query.trim() && (
        <div className="text-center py-10">
            <p className="text-lg font-medium">Tidak ada dinosaurus yang ditemukan</p>
            <p className="text-muted-foreground">Coba kata kunci pencarian yang berbeda.</p>
        </div>
      )}

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {displayDinos.map((dino) => (
          <DinoCard key={dino.id} dinosaur={dino} />
        ))}
      </div>
    </div>
  );
}
