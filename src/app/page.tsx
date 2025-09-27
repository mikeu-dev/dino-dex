import { getAllArticlesMeta } from '@/lib/articles';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Search } from '@/components/Search';
import { placeholderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default async function Home() {
  const articles = await getAllArticlesMeta();
  const sortedArticles = articles.sort((a, b) => a.title.localeCompare(b.title));
  
  const heroImage = placeholderImages.find(p => p.id === 'tyrannosaurus-rex-image') || placeholderImages[0];
  const featuredArticles = sortedArticles.slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center text-center text-white rounded-xl overflow-hidden shadow-2xl">
        <Image
          src={heroImage.imageUrl}
          alt="A mighty Tyrannosaurus Rex"
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20" />
        <div className="relative z-10 p-4 max-w-3xl space-y-4">
          <h1 className="text-5xl md:text-7xl font-extrabold font-headline tracking-tighter text-shadow-lg">
            DinoDex
          </h1>
          <p className="text-xl md:text-2xl font-light text-shadow">
            Panduan utama Anda ke dunia prasejarah. Jelajahi artikel, cari dinosaurus favorit Anda, dan ungkap misteri mereka.
          </p>
        </div>
      </section>

      {/* Search Section */}
      <section className="bg-card p-8 rounded-xl shadow-lg border">
        <h2 className="text-3xl font-bold font-headline text-center mb-6 text-primary">Cari Dinosaurus</h2>
        <Search articles={sortedArticles} />
      </section>
      
      {/* Featured Articles Section */}
      <section>
        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-6 text-center">Artikel Unggulan</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredArticles.map((article) => {
            const image = placeholderImages.find(p => p.id === article.image) || placeholderImages[0];
            return (
              <Link href={`/articles/${article.slug}`} key={article.slug} className="group block">
                <Card className="h-full transition-all duration-300 ease-in-out group-hover:shadow-2xl group-hover:-translate-y-2 border-transparent hover:border-primary">
                  <CardHeader className="p-0">
                    <div className="aspect-video relative overflow-hidden rounded-t-lg">
                       <Image
                          src={image.imageUrl}
                          alt={article.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={image.imageHint}
                        />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="font-headline text-2xl mb-2">{article.title}</CardTitle>
                    <CardDescription>{article.summary}</CardDescription>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
        {articles.length > 3 && (
            <div className="text-center mt-8">
                <Button asChild size="lg">
                    <Link href="/#search-section">
                        Lihat Semua Artikel <ArrowRight className="ml-2" />
                    </Link>
                </Button>
            </div>
        )}
      </section>
    </div>
  );
}
