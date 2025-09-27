'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { getRelatedArticles } from '@/app/actions';
import { Book, BrainCircuit } from 'lucide-react';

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
        console.error("Gagal mengambil artikel terkait:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchRelated();
  }, [currentArticleTitle, currentArticleContent, allArticleTitles]);
  
  const slugify = (title: string) => title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '');

  if (loading) {
    return (
      <Card className="bg-transparent border-none shadow-none">
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2 text-xl">
            <BrainCircuit className="h-5 w-5 text-primary"/>
            Artikel Terkait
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
    <Card className="bg-transparent border-none shadow-none">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-xl">
            <BrainCircuit className="h-5 w-5 text-primary"/>
            Artikel Terkait
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {related.map((title) => (
            <li key={title}>
              <Link href={`/articles/${slugify(title)}`} className="flex items-start gap-3 text-muted-foreground hover:text-primary transition-colors">
                <Book className="h-4 w-4 mt-1 shrink-0"/>
                <span>{title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
