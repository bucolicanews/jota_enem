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
import { Loader2, Pencil, User as UserIcon, Ban, CheckCircle2 } from 'lucide-react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { requirePermission } from '@/utils/permissionCheck'; // Updated import

const AdminProfiles = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [hasAccess, setHasAccess] = useState(false); // Changed from hasAdminAccess
  const [profiles, setProfiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProfiles = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('cliente')
      .select('*')
      .order('nome', { ascending: true });

    if (error) {
      showError('Erro ao carregar perfis.');
      console.error('Error fetching profiles:', error);
    } else {
      setProfiles(data || []);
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

      const canAccess = await requirePermission(user.id, 'canAccessAdminProfiles'); // Using granular permission
      if (!canAccess) {
        showError('Acesso negado. Você não tem permissões para gerenciar perfis.');
        navigate('/dashboard');
        return;
      }
      
      setHasAccess(true);
      fetchProfiles();
    };
    checkPermissions();
  }, [navigate, fetchProfiles]);

  if (!hasAccess) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div>Admin Profiles Content</div>
  );
};

export default AdminProfiles;