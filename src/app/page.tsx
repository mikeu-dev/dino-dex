import { getAllArticlesMeta } from '@/lib/articles';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Search } from '@/components/Search';
import { placeholderImages } from '@/lib/placeholder-images';

export default async function Home() {
  const articles = await getAllArticlesMeta();
  const sortedArticles = articles.sort((a, b) => a.title.localeCompare(b.title));

  const articleImages = sortedArticles.map(article => {
    return placeholderImages.find(p => p.id === article.image) || placeholderImages[0];
  });

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">DinoDex</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Your ultimate guide to the prehistoric world. Explore articles, search for your favorite dinosaurs, and uncover their mysteries.
        </p>
      </div>

      <Search articles={sortedArticles} />

    </div>
  );
}
