import { ArticleMeta } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { MapPin, Calendar, Clock, User, Globe } from 'lucide-react';

interface InfoboxProps {
  meta: ArticleMeta;
}

const InfoItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string | string[] }) => (
    <div className="flex items-start">
        <Icon className="h-5 w-5 text-accent mt-1 mr-3 flex-shrink-0" />
        <div>
            <p className="font-semibold text-sm text-foreground">{label}</p>
            <div className="text-sm text-muted-foreground">
                {Array.isArray(value) ? value.join(', ') : value}
            </div>
        </div>
    </div>
);

export function Infobox({ meta }: InfoboxProps) {
  return (
    <Card className="sticky top-20">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary"/>
            Quick Facts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <InfoItem icon={Calendar} label="Period" value={meta.period} />
        <Separator />
        <InfoItem icon={Clock} label="Lived" value={meta.years} />
        <Separator />
        <InfoItem icon={MapPin} label="Location" value={meta.location} />
        <Separator />
        <InfoItem icon={User} label="Discovered By" value={meta.discovered_by} />
         <Separator />
        <div>
            <p className="font-semibold text-sm text-foreground mb-2">Sources</p>
            <ul className="space-y-1">
                {meta.sources.map(source => (
                    <li key={source.url}>
                        <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline break-all">
                            {source.title}
                        </a>
                    </li>
                ))}
            </ul>
        </div>
      </CardContent>
    </Card>
  );
}
