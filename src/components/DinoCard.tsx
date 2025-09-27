import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';

interface DinoCardProps {
  name: string;
  description: string;
}

export function DinoCard({ name, description }: DinoCardProps) {
  // Use a deterministic-random image based on the dino name
  const imageSeed = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

  return (
    <Card className="h-full transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-2 border-transparent hover:border-primary">
       <CardHeader className="p-0">
        <div className="aspect-video relative overflow-hidden rounded-t-lg">
            <Image
            src={`https://picsum.photos/seed/${imageSeed}/600/400`}
            alt={name}
            fill
            className="object-cover"
            data-ai-hint="dinosaur nature"
            />
        </div>
        
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="font-headline text-2xl mb-2">{name}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardContent>
    </Card>
  );
}
