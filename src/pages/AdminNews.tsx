import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, PlusCircle, Pencil, Trash2 } from 'lucide-react';

const AdminNews = () => {
  const [newsItems, setNewsItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchNewsItems = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('news_items')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      showError('Erro ao carregar notícias.');
      console.error('Error fetching news:', error);
    } else {
      setNewsItems(data || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchNewsItems();
  }, [fetchNewsItems]);

  return (
    <div>Admin News Content</div>
  );
};

export default AdminNews;