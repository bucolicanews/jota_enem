import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, PlusCircle, Pencil, Trash2 } from 'lucide-react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { requireAdmin } from '@/utils/permissionCheck';

const AdminCompanies = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [hasAdminAccess, setHasAdminAccess] = useState(false);
  const [companies, setCompanies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchCompanies = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('empresa')
      .select('*')
      .order('nome', { ascending: true });

    if (error) {
      showError('Erro ao carregar empresas.');
      console.error('Error fetching companies:', error);
    } else {
      setCompanies(data || []);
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
      setUser(user);

      const hasAccess = await requireAdmin(user.id);
      if (!hasAccess) {
        showError('Acesso negado. Você não tem permissões de administrador.');
        navigate('/dashboard');
        return;
      }
      
      setHasAdminAccess(true);
      fetchCompanies();
    };
    checkAdmin();
  }, [navigate, fetchCompanies]);

  if (!hasAdminAccess) {
    return <div>Verificando permissões...</div>;
  }

  return (
    <div>Admin Companies Content</div>
  );
};

export default AdminCompanies;