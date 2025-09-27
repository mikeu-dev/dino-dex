import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { DinoCard } from '@/components/DinoCard';
import { Dinosaur } from '@/lib/types';
import { Search } from '@/components/Search';
import { placeholderImages } from '@/lib/placeholder-images';

async function getDinosaurs(): Promise<Dinosaur[]> {
  try {
    const res = await fetch('https://dinosaur-facts-api.shultzlab.com/api/v1/dinosaurs');
    if (!res.ok) {
      console.error('Gagal mengambil data dinosaurus');
      return [];
    }
    const data = await res.json();
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function Home() {
  const dinosaurs = await getDinosaurs();
  const sortedDinos = dinosaurs.sort((a, b) => a.name.localeCompare(b.name));
  
  const heroImage = placeholderImages.find(img => img.id === 'dino-hero-image') || {
      imageUrl: "https://picsum.photos/seed/hero/1280/720",
      imageHint: "dinosaur nature"
  };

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
            Panduan utama Anda ke dunia prasejarah. Jelajahi, cari, dan pelajari tentang dinosaurus favorit Anda dari seluruh dunia.
          </p>
        </div>
      </section>

      {/* Search and Listing Section */}
      <section className="bg-card p-8 rounded-xl shadow-lg border">
        <h2 className="text-3xl font-bold font-headline text-center mb-6 text-primary">Jelajahi Dinosaurus</h2>
        <Search dinosaurs={sortedDinos} />
      </section>
    </div>
  );
}
