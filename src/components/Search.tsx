'use client';

import { useState, useEffect, useMemo, useTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SearchIcon, Loader2 } from 'lucide-react';
import FlexSearch from 'flexsearch';
import type { ArticleMeta } from '@/lib/types';
import { placeholderImages } from '@/lib/placeholder-images';

interface SearchableArticle {
  slug: string;
  title: string;
  summary: string;
  content: string;
}

interface Props {
  articles: ArticleMeta[];
}

export function Search({ articles }: Props) {
  const [index, setIndex] = useState<FlexSearch.Document<SearchableArticle, true> | null>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ArticleMeta[]>(articles);
  const [isPending, startTransition] = useTransition();

  const articleMap = useMemo(() => {
    return new Map(articles.map(article => [article.slug, article]));
  }, [articles]);

  useEffect(() => {
    let isMounted = true;
    const searchIndex = new FlexSearch.Document<SearchableArticle, true>({
      document: {
        id: 'slug',
        index: ['title', 'summary', 'content'],
      },
      tokenize: 'forward',
    });
    
    fetch('/search-index.json')
      .then(response => response.json())
      .then((searchData: SearchableArticle[]) => {
        if (isMounted) {
          searchData.forEach(doc => searchIndex.add(doc));
          setIndex(searchIndex);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = e.target.value;
    setQuery(newQuery);

    startTransition(() => {
      if (!newQuery.trim() || !index) {
        setResults(articles);
        return;
      }

      const searchResults = index.search(newQuery, { enrich: true });
      const foundSlugs = new Set<string>();

      searchResults.forEach(res => {
        res.result.forEach(doc => {
          foundSlugs.add(doc.id as string);
        });
      });

      const matchedArticles = Array.from(foundSlugs)
        .map(slug => articleMap.get(slug))
        .filter((article): article is ArticleMeta => !!article);

      setResults(matchedArticles);
    });
  };
  
  const displayArticles = query.trim() ? results : articles;

  return (
    <div className="space-y-6">
      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for a dinosaur..."
          className="w-full pl-10 text-base"
          onChange={handleSearch}
          value={query}
        />
        {isPending && <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 animate-spin text-muted-foreground" />}
      </div>
      
      {displayArticles.length === 0 && query.trim() && (
        <div className="text-center py-10">
            <p className="text-lg font-medium">No dinosaurs found</p>
            <p className="text-muted-foreground">Try a different search term.</p>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayArticles.map((article) => {
          const image = placeholderImages.find(p => p.id === article.image) || placeholderImages[0];
          return (
            <Link href={`/articles/${article.slug}`} key={article.slug} className="group block">
              <Card className="h-full transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
                <CardHeader>
                  <div className="aspect-video relative overflow-hidden rounded-t-lg -mt-6 -mx-6 mb-4">
                     <Image
                        src={image.imageUrl}
                        alt={article.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                  </div>
                  <CardTitle className="font-headline text-2xl">{article.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{article.summary}</CardDescription>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
