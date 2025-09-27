'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getRelatedArticles } from '@/app/actions';
import { Book, BrainCircuit } from 'lucide-react';
import { ArticleFrontmatter } from '@/lib/types';

interface RelatedArticlesProps {
  currentArticleTitle: string;
  currentArticleContent: string;
  allArticleTitles: string[];
}

export function RelatedArticles({ currentArticleTitle, currentArticleContent, allArticleTitles }: RelatedArticlesProps) {
  const [related, setRelated] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRelated() {
      try {
        const suggestions = await getRelatedArticles({
          articleTitle: currentArticleTitle,
          articleContent: currentArticleContent,
          allArticleTitles,
        });
        setRelated(suggestions.relatedArticles);
      } catch (error) {
        console.error("Failed to fetch related articles:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchRelated();
  }, [currentArticleTitle, currentArticleContent, allArticleTitles]);
  
  const slugify = (title: string) => title.toLowerCase().replace(/\s+/g, '-');

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-primary"/>
            Related Articles
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-2/3" />
        </CardContent>
      </Card>
    );
  }

  if (related.length === 0) {
    return null;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <BrainCircuit className="h-5 w-5 text-primary"/>
            Related Articles
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {related.map((title) => (
            <li key={title}>
              <Link href={`/articles/${slugify(title)}`} className="flex items-center gap-2 text-accent hover:underline">
                <Book className="h-4 w-4"/>
                <span>{title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
