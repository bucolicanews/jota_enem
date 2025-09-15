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
import { Loader2, Pencil, User as UserIcon, Ban, CheckCircle2, RefreshCw } from 'lucide-react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { requireAdmin } from '@/utils/permissions';

const AdminProfiles = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [hasAdminAccess, setHasAdminAccess] = useState(false);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkingPermissions, setCheckingPermissions] = useState(true);

  const fetchProfiles = useCallback(async () => {
    setLoading(true);

    const { data, error } = await supabase
      .from('cliente')
      .select('*, permissao:permissao_id(*)')
      .not('permissao.nome', 'in', '("dev", "prof")')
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
      } else {
        setHasAdminAccess(true);
        fetchProfiles();
      }

      setCheckingPermissions(false);
    };
    checkAdmin();
  }, [navigate, fetchProfiles]);

  const handleEditProfile = (profile) => {
    navigate(`/admin/profiles/${profile.id}`);
  };

  const handleDeleteProfile = (profile) => {
    console.log('Botão de banir/deletar clicado para o perfil:', profile);
  };

  const handleResetPassword = async (email) => {
    setIsSubmitting(true);
    try {
      const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      
      if (error) {
        showError(`Erro ao enviar e-mail de redefinição de senha: ${error.message}`);
      } else {
        showSuccess('E-mail de redefinição de senha enviado com sucesso!');
      }
    } catch (error) {
      showError('Erro ao enviar e-mail de redefinição de senha.');
      console.error('Reset password error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (checkingPermissions) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!hasAdminAccess) {
    return null;
  }

  return (
    <main className="space-y-8 p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle>Gerenciamento de Perfis</CardTitle>
          <CardDescription>Gerencie todos os usuários e suas permissões.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
            </div>
          ) : profiles.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>E-mail</TableHead>
                  <TableHead>Permissão</TableHead>
                  <TableHead>Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {profiles.map((profile) => (
                  <TableRow key={profile.id}>
                    <TableCell className="font-medium">{profile.nome}</TableCell>
                    <TableCell>{profile.email}</TableCell>
                    <TableCell>{profile.permissao.nome}</TableCell>
                    <TableCell className="space-x-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEditProfile(profile)}>
                        <Pencil className="h-4 w-4 text-blue-500" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteProfile(profile)}>
                        <Ban className="h-4 w-4 text-red-500" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleResetPassword(profile.email)}
                        disabled={isSubmitting}
                      >
                        <RefreshCw className="h-4 w-4 text-purple-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center text-gray-500 py-8">Nenhum perfil encontrado.</p>
          )}
        </CardContent>
      </Card>
    </main>
  );
};

export default AdminProfiles;