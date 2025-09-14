import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, PlusCircle, Pencil, Trash2, Shield } from 'lucide-react';

const AdminPermissoes = () => {
  const [permissoes, setPermissoes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPermissoes = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('permissoes')
      .select('*')
      .order('nome', { ascending: true });

    if (error) {
      showError('Erro ao carregar permissões.');
      console.error('Error fetching permissoes:', error);
    } else {
      setPermissoes(data || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchPermissoes();
  }, [fetchPermissoes]);

  return (
    <div>Admin Permissoes Content</div>
  );
};

export default AdminPermissoes;