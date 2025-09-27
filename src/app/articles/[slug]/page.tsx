import { getArticleBySlug, getAllArticlesMeta, getArticleSlugs } from '@/lib/articles';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { Infobox } from '@/components/Infobox';
import { RelatedArticles } from '@/components/RelatedArticles';
import { placeholderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { Clock, BookOpen, User } from 'lucide-react';

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const slugs = getArticleSlugs();
  return slugs.map((slug) => ({
    slug: slug.replace(/\.mdx$/, ''),
  }));
}

export async function generateMetadata({ params }: Props) {
  try {
    const { meta } = await getArticleBySlug(params.slug);
    return {
      title: `${meta.title} | DinoDex`,
      description: meta.summary,
    };
  } catch (error) {
    return {
      title: 'Not Found | DinoDex',
      description: 'The page you are looking for does not exist.',
    };
  }
}

export default async function ArticlePage({ params }: Props) {
  let article;
  try {
    article = await getArticleBySlug(params.slug);
  } catch (e) {
    notFound();
  }

  const allArticles = await getAllArticlesMeta();
  const allArticleTitles = allArticles.map(a => a.title);

  const { meta, content } = article;
  const image = placeholderImages.find(p => p.id === meta.image) || placeholderImages[0];

  return (
    <article className="max-w-6xl mx-auto">
      <header className="mb-8">
        <h1 className="font-headline text-4xl md:text-5xl font-extrabold tracking-tighter mb-2 text-primary">
          {meta.title}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground">{meta.summary}</p>
        <div className="mt-4 flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
                <User className="h-4 w-4" />
                <span>{meta.discovered_by}</span>
            </div>
            <div className="flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                <span>{meta.readingTime}</span>
            </div>
             <div className="flex items-center gap-1.5">
                <BookOpen className="h-4 w-4" />
                <span>{meta.license}</span>
            </div>
        </div>
      </header>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <div className="relative aspect-video w-full mb-8 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={image.imageUrl}
              alt={meta.title}
              fill
              className="object-cover"
              priority
              data-ai-hint={image.imageHint}
            />
          </div>
          
          <div className="prose dark:prose-invert max-w-none prose-p:text-lg prose-p:leading-relaxed prose-headings:font-headline prose-headings:text-primary prose-a:text-accent hover:prose-a:text-accent/80">
            <MDXRemote source={content} />
          </div>
        </div>

        <aside className="lg:col-span-1 space-y-6">
          <Infobox meta={meta} />
          <RelatedArticles 
            currentArticleTitle={meta.title}
            currentArticleContent={content}
            allArticleTitles={allArticleTitles}
          />
        </aside>
      </div>
    </article>
  );
}
