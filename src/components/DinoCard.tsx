import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import type { Dinosaur } from '@/lib/types';

interface DinoCardProps {
  dinosaur: Dinosaur;
}

export function DinoCard({ dinosaur }: DinoCardProps) {
  const slug = dinosaur.name.toLowerCase().replace(/\s+/g, '-');
  const imageSeed = dinosaur.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const imageUrl = `https://picsum.photos/seed/${imageSeed}/600/400`;

  return (
    <Link href={`/articles/${slug}`} className="group block h-full">
      <Card className="h-full transition-all duration-300 ease-in-out group-hover:shadow-2xl group-hover:-translate-y-2 border-transparent hover:border-primary">
        <CardHeader className="p-0">
          <div className="aspect-video relative overflow-hidden rounded-t-lg">
              <Image
              src={imageUrl}
              alt={dinosaur.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint="dinosaur"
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
