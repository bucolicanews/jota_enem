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

interface ClientProfile {
  id: string;
  nome: string | null;
  email: string | null;
  apelido: string | null;
  avatar_url: string | null;
  is_admin: boolean;
  nivel_dificuldade: string;
  nota_avaliacao: number;
  data_criacao: string;
  bloqueado: boolean;
}

const AdminProfiles = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [profiles, setProfiles] = useState<ClientProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [editingProfile, setEditingProfile] = useState<ClientProfile | null>(null);
  const [editNome, setEditNome] = useState('');
  const [editApelido, setEditApelido] = useState('');
  const [editIsAdmin, setEditIsAdmin] = useState(false);
  const [editNivelDificuldade, setEditNivelDificuldade] = useState('');
  const [editNotaAvaliacao, setEditNotaAvaliacao] = useState(0);
  const [editBloqueado, setEditBloqueado] = useState(false);

  const fetchProfiles = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('cliente')
      .select('*')
      .order('data_criacao', { ascending: false });

    if (error) {
      showError('Erro ao carregar perfis de usuários.');
      console.error('Error fetching profiles:', error);
    } else {
      setProfiles(data as ClientProfile[]);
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

      const { data: profile, error } = await supabase
        .from('cliente')
        .select('is_admin')
        .eq('id', user.id)
        .single();

      if (error || !profile?.is_admin) {
        showError('Acesso negado. Você não tem permissões de administrador.');
        navigate('/dashboard');
        return;
      }
      setIsAdmin(true);
      fetchProfiles();
    };
    checkAdmin();
  }, [navigate, fetchProfiles]);

  const handleEditClick = (profile: ClientProfile) => {
    setEditingProfile(profile);
    setEditNome(profile.nome || '');
    setEditApelido(profile.apelido || '');
    setEditIsAdmin(profile.is_admin);
    setEditNivelDificuldade(profile.nivel_dificuldade);
    setEditNotaAvaliacao(profile.nota_avaliacao);
    setEditBloqueado(profile.bloqueado);
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProfile) return;

    setIsSubmitting(true);
    const { error } = await supabase
      .from('cliente')
      .update({
        nome: editNome,
        apelido: editApelido,
        is_admin: editIsAdmin,
        nivel_dificuldade: editNivelDificuldade,
        nota_avaliacao: editNotaAvaliacao,
        bloqueado: editBloqueado,
      })
      .eq('id', editingProfile.id);

    if (error) {
      showError(`Erro ao atualizar perfil: ${error.message}`);
      console.error('Update profile error:', error);
    } else {
      showSuccess('Perfil atualizado com sucesso!');
      setEditingProfile(null);
      fetchProfiles();
    }
    setIsSubmitting(false);
  };

  const handleToggleBlock = async (profileId: string, currentStatus: boolean) => {
    setIsSubmitting(true);
    const { error } = await supabase
      .from('cliente')
      .update({ bloqueado: !currentStatus })
      .eq('id', profileId);

    if (error) {
      showError(`Erro ao ${currentStatus ? 'desbloquear' : 'bloquear'} usuário: ${error.message}`);
      console.error('Toggle block error:', error);
    } else {
      showSuccess(`Usuário ${currentStatus ? 'desbloqueado' : 'bloqueado'} com sucesso!`);
      fetchProfiles();
    }
    setIsSubmitting(false);
  };

  if (!isAdmin) {
    return <div>Verificando permissões...</div>;
  }

  return (
    <main className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Gerenciar Perfis de Usuários</CardTitle>
          <CardDescription>Visualize e edite as informações dos alunos.</CardDescription>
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
                  <TableHead>Email</TableHead>
                  <TableHead>Nome</TableHead>
                  <TableHead>Apelido</TableHead>
                  <TableHead>Admin</TableHead>
                  <TableHead>Nível</TableHead>
                  <TableHead>Nota</TableHead>
                  <TableHead>Criado em</TableHead>
                  <TableHead>Bloqueado</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {profiles.map((profile) => (
                  <TableRow key={profile.id}>
                    <TableCell className="font-medium">{profile.email}</TableCell>
                    <TableCell>{profile.nome || '-'}</TableCell>
                    <TableCell>{profile.apelido || '-'}</TableCell>
                    <TableCell>{profile.is_admin ? 'Sim' : 'Não'}</TableCell>
                    <TableCell>{profile.nivel_dificuldade}</TableCell>
                    <TableCell>{profile.nota_avaliacao.toFixed(2)}</TableCell>
                    <TableCell>{new Date(profile.data_criacao).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell>{profile.bloqueado ? 'Sim' : 'Não'}</TableCell>
                    <TableCell className="text-right space-x-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEditClick(profile)}>
                        <Pencil className="h-4 w-4 text-blue-500" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleToggleBlock(profile.id, profile.bloqueado)}
                        disabled={isSubmitting}
                      >
                        {profile.bloqueado ? (
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                        ) : (
                          <Ban className="h-4 w-4 text-red-500" />
                        )}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center text-gray-500 py-8">Nenhum perfil de usuário encontrado.</p>
          )}
        </CardContent>
      </Card>

      {editingProfile && (
        <Dialog open={!!editingProfile} onOpenChange={() => setEditingProfile(null)}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Editar Perfil de Usuário</DialogTitle>
              <DialogDescription>
                Faça as alterações necessárias no perfil de {editingProfile.email}.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleUpdateProfile} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-nome">Nome</Label>
                <Input id="edit-nome" value={editNome} onChange={(e) => setEditNome(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-apelido">Apelido</Label>
                <Input id="edit-apelido" value={editApelido} onChange={(e) => setEditApelido(e.target.value)} />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="edit-is-admin"
                  checked={editIsAdmin}
                  onCheckedChange={setEditIsAdmin}
                />
                <Label htmlFor="edit-is-admin">É Administrador</Label>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-nivel-dificuldade">Nível de Dificuldade</Label>
                <Input id="edit-nivel-dificuldade" value={editNivelDificuldade} onChange={(e) => setEditNivelDificuldade(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-nota-avaliacao">Nota de Avaliação</Label>
                <Input id="edit-nota-avaliacao" type="number" step="0.01" value={editNotaAvaliacao} onChange={(e) => setEditNotaAvaliacao(parseFloat(e.target.value))} />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="edit-bloqueado"
                  checked={editBloqueado}
                  onCheckedChange={setEditBloqueado}
                />
                <Label htmlFor="edit-bloqueado">Bloqueado</Label>
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setEditingProfile(null)}>Cancelar</Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Salvar Alterações
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </main>
  );
};

export default AdminProfiles;