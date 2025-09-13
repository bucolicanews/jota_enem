import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { NewsCard } from '@/components/NewsCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

interface NewsItem {
  title: string;
  link: string;
  pubDate: string;
  description: string;
  thumbnailUrl?: string;
  source: string;
  type: 'news' | 'video';
}

const GOOGLE_NEWS_URL = 'https://news.google.com/rss/search?q=ENEM&hl=pt-BR&gl=BR&ceid=BR:pt-419';
const YOUTUBE_URL = 'https://www.youtube.com/feeds/videos.xml?channel_id=UC-p-gS-g_c_UNtLsy2I7-SQ'; // Canal Descomplica

const parseFeed = (feedData: any, type: 'news' | 'video'): NewsItem[] => {
  const items = feedData?.rss?.channel?.item;
  if (!Array.isArray(items)) return [];

  return items.map((item: any) => {
    const title = item.title?._text || 'Sem título';
    const link = item.link?._text || '#';
    const pubDate = item.pubDate?._text ? new Date(item.pubDate._text).toISOString() : new Date().toISOString();
    const description = item.description?._cdata || item.description?._text || '';

    if (type === 'video') {
      const mediaGroup = item['media:group'];
      const videoDescription = mediaGroup?.['media:description']?._text || description;
      const thumbnailUrl = mediaGroup?.['media:thumbnail']?._attributes?.url || '';
      return { title, link, pubDate, description: videoDescription, thumbnailUrl, source: 'YouTube', type: 'video' };
    } else {
      return { title, link, pubDate, description, source: item.source?._text || 'Google Notícias', type: 'news' };
    }
  });
};

const News = () => {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);
      try {
        const [newsResponse, videosResponse] = await Promise.all([
          supabase.functions.invoke('fetch-rss-as-json', { body: { feedUrl: GOOGLE_NEWS_URL } }),
          supabase.functions.invoke('fetch-rss-as-json', { body: { feedUrl: YOUTUBE_URL } })
        ]);

        if (newsResponse.error) throw new Error(`Google News: ${newsResponse.error.message}`);
        if (videosResponse.error) throw new Error(`YouTube: ${videosResponse.error.message}`);

        const newsItems = parseFeed(newsResponse.data, 'news');
        const videoItems = parseFeed(videosResponse.data, 'video');

        const combinedItems = [...newsItems, ...videoItems];
        combinedItems.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());

        setItems(combinedItems);
      } catch (err: any) {
        setError('Não foi possível carregar as notícias. Tente novamente mais tarde.');
        console.error('Error fetching news:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  return (
    <main>
      <p className="text-xl text-gray-600 mb-8">
        Fique por dentro das últimas notícias, dicas e vídeos sobre o ENEM.
      </p>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="flex flex-col space-y-3">
              <Skeleton className="h-[125px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Erro</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <NewsCard key={item.link} item={item} />
          ))}
        </div>
      )}
    </main>
  );
};

export default News;