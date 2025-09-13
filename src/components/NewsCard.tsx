import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Globe, Youtube } from 'lucide-react';

interface NewsItem {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  thumbnailUrl?: string;
  source: string;
  type: 'news' | 'video';
}

export const NewsCard = ({ item }: { item: NewsItem }) => {
  const cleanDescription = (html: string) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
  };

  const formattedDate = new Date(item.pubDate).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return (
    <a href={item.link} target="_blank" rel="noopener noreferrer" className="block transform hover:-translate-y-1 transition-transform duration-300">
      <Card className="h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
        {item.type === 'video' && item.thumbnailUrl && (
          <img src={item.thumbnailUrl} alt={item.title} className="rounded-t-lg object-cover w-full h-48" />
        )}
        <CardHeader>
          <CardTitle className="text-lg leading-snug">{item.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="text-sm text-muted-foreground line-clamp-3">
            {cleanDescription(item.description)}
          </p>
        </CardContent>
        <CardFooter className="flex justify-between items-center text-xs text-muted-foreground">
          <Badge variant="outline" className="flex items-center gap-1">
            {item.type === 'video' ? <Youtube className="h-3 w-3" /> : <Globe className="h-3 w-3" />}
            {item.source}
          </Badge>
          <span>{formattedDate}</span>
        </CardFooter>
      </Card>
    </a>
  );
};