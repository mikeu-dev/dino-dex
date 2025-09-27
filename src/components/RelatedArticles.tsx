'use client';

import { useEffect, useState } from 'react';
import { getRelatedArticleSuggestions } from '@/ai/flows/related-article-suggestions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Lightbulb } from 'lucide-react';
import Link from 'next/link';

interface RelatedArticlesProps {
  currentArticleTitle: string;
  articleContent: string;
  allArticleTitles: string[];
}

export function RelatedArticles({
  currentArticleTitle,
  articleContent,
  allArticleTitles,
}: RelatedArticlesProps) {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSuggestions() {
      setLoading(true);
      try {
        const result = await getRelatedArticleSuggestions({
          articleTitle: currentArticleTitle,
          articleContent,
          allArticleTitles,
        });
        setSuggestions(result.relatedArticles);
      } catch (error) {
        console.error('Error fetching related articles:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchSuggestions();
  }, [currentArticleTitle, articleContent, allArticleTitles]);

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2 text-xl">
            <Lightbulb className="h-5 w-5 text-primary" />
            Related Articles
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-4/5" />
          <Skeleton className="h-5 w-3/4" />
        </CardContent>
      </Card>
    );
  }

  if (suggestions.length === 0) {
    return null;
  }

  return (
    <Card className="border-primary/20">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-xl">
          <Lightbulb className="h-5 w-5 text-primary" />
          Related Articles
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {suggestions.map((title) => (
            <li key={title}>
              <Link
                href={`/articles/${title.toLowerCase().replace(/ /g, '-')}`}
                className="text-sm text-muted-foreground hover:text-primary hover:underline"
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
