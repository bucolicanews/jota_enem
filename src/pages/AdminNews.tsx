import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, PlusCircle } from 'lucide-react';
import { requireAdmin } from '@/utils/permissionCheck';

const AdminNews = () => {
  const navigate = useNavigate();
  const [hasAdminAccess, setHasAdminAccess] = useState(false);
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
    const checkAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }

      const hasAccess = await requireAdmin(user.id);
      if (!hasAccess) {
        showError('Acesso negado. Apenas administradores e desenvolvedores podem acessar.');
        navigate('/dashboard');
        return;
      }
      
      setHasAdminAccess(true);
      fetchNewsItems();
    };
    checkAdmin();
  }, [navigate, fetchNewsItems]);

  if (!hasAdminAccess) {
    return <div className="flex justify-center items-center h-64">Verificando permissões...</div>;
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Administrar Notícias</CardTitle>
          <CardDescription>Gerencie as notícias e vídeos do ENEM</CardDescription>
        </CardHeader>
        <CardContent>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Adicionar Notícia
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Notícias</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : newsItems.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">
              Nenhuma notícia encontrada.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Título</TableHead>
                  <TableHead>Fonte</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Data</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {newsItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.title}</TableCell>
                    <TableCell>{item.source}</TableCell>
                    <TableCell>{item.type}</TableCell>
                    <TableCell>
                      {new Date(item.created_at).toLocaleDateString('pt-BR')}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminNews;