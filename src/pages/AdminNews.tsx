import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, PlusCircle, Pencil, Trash2 } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { requirePermission } from '@/utils/permissionCheck'; // Updated import

const AdminNews = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [hasAccess, setHasAccess] = useState(false); // Changed from hasAdminAccess
  const [newsItems, setNewsItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    const checkPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUser(user);

      const canAccess = await requirePermission(user.id, 'canAccessAdminNews'); // Using granular permission
      if (!canAccess) {
        showError('Acesso negado. Você não tem permissões para gerenciar notícias.');
        navigate('/dashboard');
        return;
      }
      
      setHasAccess(true);
      fetchNewsItems();
    };
    checkPermissions();
  }, [navigate, fetchNewsItems]);

  if (!hasAccess) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div>Admin News Content</div>
  );
};

export default AdminNews;