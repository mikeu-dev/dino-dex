import Image from 'next/image';
import { Infobox } from '@/components/Infobox';
import { notFound } from 'next/navigation';
import { Dinosaur } from '@/lib/types';
import { RelatedArticles } from '@/components/RelatedArticles';

type Props = {
  params: { slug: string };
};

async function getDinosaur(slug: string): Promise<Dinosaur | null> {
  try {
    const res = await fetch(`https://dinosaur-facts-api.shultzlab.com/api/v1/dinosaurs/${slug}`);
    if (!res.ok) {
      return null;
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
}

export async function generateMetadata({ params }: Props) {
  const dinosaur = await getDinosaur(params.slug);

  if (!dinosaur) {
    return {
      title: 'Tidak Ditemukan | DinoDex',
      description: 'Dinosaurus yang Anda cari tidak ada.',
    };
  }

  return {
    title: `${dinosaur.name} | DinoDex`,
    description: dinosaur.description,
  };
}

async function getAllDinosaurTitles(): Promise<string[]> {
    try {
        const res = await fetch('https://dinosaur-facts-api.shultzlab.com/api/v1/dinosaurs');
        if (!res.ok) return [];
        const dinosaurs: Dinosaur[] = await res.json();
        return dinosaurs.map(d => d.name);
    } catch (error) {
        console.error('Failed to fetch dinosaur titles', error);
        return [];
    }
}

export default async function ArticlePage({ params }: Props) {
  const dinosaur = await getDinosaur(params.slug);
  const allDinoTitles = await getAllDinosaurTitles();

  if (!dinosaur) {
    notFound();
  }

  const imageUrl = `https://dinosaur-facts-api.shultzlab.com/images/${params.slug}.png`;
  const imageSeed = dinosaur.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const fallbackImageUrl = `https://picsum.photos/seed/${imageSeed}/1280/720`;

  return (
    <article className="max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-4 gap-12">
        <div className="lg:col-span-3">
          <header className="mb-8">
            <div className="relative aspect-video w-full mb-8 rounded-lg overflow-hidden shadow-xl bg-muted">
              <Image
                src={imageUrl}
                alt={dinosaur.name}
                fill
                className="object-contain p-4"
                priority
                data-ai-hint="dinosaur"
                 onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = fallbackImageUrl;
                    target.classList.add('object-cover');
                    target.classList.remove('object-contain', 'p-4');
                  }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tighter text-white text-shadow-lg">
                  {dinosaur.name}
                </h1>
              </div>
            </div>
            
          </header>

          <div className="prose prose-lg dark:prose-invert max-w-none prose-p:leading-relaxed prose-headings:font-headline prose-headings:text-primary">
            <h2>Description</h2>
            <p>{dinosaur.description}</p>
            
            <h2>More Information</h2>
            <p>For more detailed information, please visit the <a href={`https://en.wikipedia.org/wiki/${dinosaur.name}`} target="_blank" rel="noopener noreferrer">Wikipedia page</a>.</p>
          </div>
        </div>

        <aside className="lg:col-span-1 space-y-8">
          <Infobox dinosaur={dinosaur} />
          <RelatedArticles
              currentArticleTitle={dinosaur.name}
              articleContent={dinosaur.description}
              allArticleTitles={allDinoTitles}
            />
        </aside>
      </div>
    </article>
  );
}
