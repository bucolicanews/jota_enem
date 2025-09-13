import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { NewsCard } from '@/components/NewsCard';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NewsItem {
  id: string;
  title: string;
  link: string;
  pub_date: string;
  description: string;
  thumbnail_url?: string;
  source: string;
  type: 'news' | 'video';
}

const News = () => {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchNewsFromDb = useCallback(async () => {
    const { data, error: dbError } = await supabase
      .from('news_items')
      .select('*')
      .order('pub_date', { ascending: false })
      .limit(50);

    if (dbError) {
      setError('Não foi possível carregar o conteúdo.');
      console.error('DB fetch error:', dbError);
    } else {
      setItems(data as NewsItem[]);
    }
  }, []);

  const handleSync = useCallback(async () => {
    setSyncing(true);
    setError(null);
    try {
      const { data, error: functionError } = await supabase.functions.invoke('sync-youtube-videos');
      
      if (functionError) throw functionError;
      
      if (data.error) throw new Error(data.error);

      // After sync, refresh the data from the database
      await fetchNewsFromDb();
    } catch (err: any) {
      setError(`Ocorreu um erro ao sincronizar: ${err.message}`);
      console.error('Sync error:', err);
    } finally {
      setSyncing(false);
    }
  }, [fetchNewsFromDb]);

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      await fetchNewsFromDb();
      setLoading(false);
      // Automatically sync on first load
      handleSync();
    };
    init();
  }, [fetchNewsFromDb, handleSync]);

  return (
    <main>
      <div className="flex justify-between items-center mb-8">
        <p className="text-xl text-gray-600">
          Fique por dentro das últimas notícias, dicas e vídeos sobre o ENEM.
        </p>
        <Button onClick={handleSync} disabled={syncing}>
          <RefreshCw className={`mr-2 h-4 w-4 ${syncing ? 'animate-spin' : ''}`} />
          {syncing ? 'Sincronizando...' : 'Atualizar'}
        </Button>
      </div>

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

      {!loading && !error && items.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhum conteúdo encontrado.</p>
          <p className="text-sm text-muted-foreground">Clique em "Atualizar" para buscar os vídeos mais recentes.</p>
        </div>
      )}

      {!loading && items.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </main>
  );
};

export default News;