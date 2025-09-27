import { DinoCard } from '@/components/DinoCard';

type Dinosaur = {
  Name: string;
  Description: string;
};

async function getDinosaurs() {
  try {
    const res = await fetch('https://dinosaur-facts-api.shultzlab.com/dinosaurs');
    if (!res.ok) {
      throw new Error('Failed to fetch dinosaurs');
    }
    const data = await res.json();
    // API returns dinosaurs with Title-case keys, so we map them to lowercase
    return data.map((d: Dinosaur) => ({
      name: d.Name,
      description: d.Description,
    }));
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function DinosPage() {
  const dinosaurs = await getDinosaurs();

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight text-primary">
          Explore Dinosaurs
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Browse through a list of dinosaurs fetched from a public API.
        </p>
      </div>

      {dinosaurs.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dinosaurs.map((dino: { name: string; description: string }) => (
            <DinoCard key={dino.name} name={dino.name} description={dino.description} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10">
          <p className="text-lg font-medium">Could not load dinosaurs</p>
          <p className="text-muted-foreground">
            There was an issue fetching data from the API. Please try again later.
          </p>
        </div>
      )}
    </div>
  );
}
