import { Dinosaur } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Globe, Info, Link as LinkIcon, Scale, Footprints, Calendar, MapPin, PersonStanding, Utensils } from 'lucide-react';

interface InfoboxProps {
  dinosaur: Dinosaur;
}

const InfoItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string | string[] | undefined }) => {
    if (!value) return null;
    return (
        <div className="flex items-start">
            <Icon className="h-5 w-5 text-primary mt-1 mr-4 flex-shrink-0" />
            <div>
                <p className="font-semibold text-sm text-foreground">{label}</p>
                <div className="text-sm text-muted-foreground">
                    {Array.isArray(value) ? value.join(', ') : value}
                </div>
            </div>
        </div>
    );
}

export function Infobox({ dinosaur }: InfoboxProps) {
  return (
    <Card className="sticky top-24 border-primary/20">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-xl">
            <Info className="h-5 w-5 text-primary"/>
            Detail
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <InfoItem icon={Footprints} label="Type" value={dinosaur.type} />
        <Separator />
        <InfoItem icon={Scale} label="Length" value={dinosaur.length} />
        <Separator />
        <InfoItem icon={Utensils} label="Diet" value={dinosaur.diet} />
        <Separator />
        <InfoItem icon={Calendar} label="When Lived" value={dinosaur.whenLived} />
        <Separator />
        <InfoItem icon={MapPin} label="Found In" value={dinosaur.foundIn} />
         <Separator />
        <div>
            <p className="font-semibold text-sm text-foreground mb-2 flex items-center gap-4"><LinkIcon className="h-5 w-5 text-primary" /> Sumber</p>
            <ul className="space-y-2 pl-9">
                <li>
                    <a href={`https://en.wikipedia.org/wiki/${dinosaur.name}`} target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary hover:underline break-all">
                        Wikipedia
                    </a>
                </li>
            </ul>
        </div>
      </CardContent>
    </Card>
  );
}
