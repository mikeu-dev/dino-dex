import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import type { Dinosaur } from '@/lib/types';

interface DinoCardProps {
  dinosaur: Dinosaur;
}

export function DinoCard({ dinosaur }: DinoCardProps) {
  const slug = dinosaur.name.toLowerCase().replace(/\s+/g, '-');
  const imageUrl = `https://dinosaur-facts-api.shultzlab.com/images/${slug}.png`;
  const imageSeed = dinosaur.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const fallbackImageUrl = `https://picsum.photos/seed/${imageSeed}/600/400`;

  return (
    <Link href={`/articles/${slug}`} className="group block h-full">
      <Card className="h-full transition-all duration-300 ease-in-out group-hover:shadow-2xl group-hover:-translate-y-2 border-transparent hover:border-primary">
        <CardHeader className="p-0">
          <div className="aspect-video relative overflow-hidden rounded-t-lg">
              <Image
              src={imageUrl}
              alt={dinosaur.name}
              fill
              className="object-contain transition-transform duration-300 group-hover:scale-105 p-4"
              data-ai-hint="dinosaur"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = fallbackImageUrl;
                target.classList.add('object-cover');
                target.classList.remove('object-contain', 'p-4');
              }}
              />
          </div>
        </CardHeader>
        <CardContent className="p-6">
          <CardTitle className="font-headline text-2xl mb-2">{dinosaur.name}</CardTitle>
          <CardDescription className="line-clamp-3">{dinosaur.description}</CardDescription>
        </CardContent>
      </Card>
    </Link>
  );
}
