import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, UserPlus } from 'lucide-react';
import { PasswordInput } from '@/components/ui/password-input';
import type { User as SupabaseUser } from '@supabase/supabase-js';

interface UserProfile {
  id: string;
  email: string | null;
  is_admin: boolean;
  is_dev: boolean;
  nome: string | null;
}

const UserManagement = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<SupabaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [role, setRole] = useState<'user' | 'admin' | 'dev'>('user');

  useEffect(() => {
    const checkPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setCurrentUser(user);

      const { data: profile, error } = await supabase
        .from('cliente')
        .select('id, email, nome, is_admin, is_dev')
        .eq('id', user.id)
        .single();

      if (error || (!profile?.is_admin && !profile?.is_dev)) {
        showError('Acesso negado. Você não tem permissões para gerenciar usuários.');
        navigate('/dashboard');
        return;
      }

      setUserProfile(profile as UserProfile);
      setLoading(false);
    };
    checkPermissions();
  }, [navigate]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !userProfile) return;

    // Verificar restrições de permissão - admin não pode criar dev
    if (userProfile.is_admin && role === 'dev') {
      showError('Administradores não podem criar usuários desenvolvedores.');
      return;
    }

    if (!email || !password || !nome) {
      showError('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Criar usuário no Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            first_name: nome,
            last_name: apelido || '',
          }
        }
      });

      if (authError) {
        throw authError;
      }

      if (authData.user) {
        // Criar perfil com a role apropriada
        const { error: profileError } = await supabase
          .from('cliente')
          .insert({
            id: authData.user.id,
            email,
            nome,
            apelido: apelido || null,
            is_admin: role === 'admin',
            is_dev: role === 'dev',
            nivel_dificuldade: 'iniciante',
            nota_avaliacao: 0.00,
            ativo: true,
            bloqueado: false
          });

        if (profileError) {
          throw profileError;
        }

        showSuccess('Usuário criado com sucesso!');
        setEmail('');
        setPassword('');
        setNome('');
        setApelido('');
        setRole('user');
      }
    } catch (error: any) {
      showError(`Erro ao criar usuário: ${error.message}`);
      console.error('Erro ao criar usuário:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <main className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Criar Novo Usuário</CardTitle>
          <CardDescription>
            {userProfile?.is_dev 
              ? 'Como desenvolvedor, você pode criar usuários com qualquer função.'
              : 'Como administrador, você pode criar usuários comuns e administradores.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleCreateUser} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  required 
                  placeholder="usuario@exemplo.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <PasswordInput 
                  id="password" 
                  value={password} 
                  onChange={(e) => setPassword(e.target.value)} 
                  required 
                  placeholder="••••••••"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nome">Nome Completo</Label>
                <Input 
                  id="nome" 
                  value={nome} 
                  onChange={(e) => setNome(e.target.value)} 
                  required 
                  placeholder="Nome completo do usuário"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="apelido">Apelido (Opcional)</Label>
                <Input 
                  id="apelido" 
                  value={apelido} 
                  onChange={(e) => setApelido(e.target.value)} 
                  placeholder="Como será chamado no chat"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="role">Função do Usuário</Label>
                <Select value={role} onValueChange={(value: 'user' | 'admin' | 'dev') => setRole(value)}>
                  <SelectTrigger id="role">
                    <SelectValue placeholder="Selecione a função" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">Usuário</SelectItem>
                    <SelectItem value="admin">Administrador</SelectItem>
                    {userProfile?.is_dev && (
                      <SelectItem value="dev">Desenvolvedor</SelectItem>
                    )}
                  </SelectContent>
                </Select>
                {!userProfile?.is_dev && role === 'dev' && (
                  <p className="text-sm text-red-500 mt-1">
                    Apenas desenvolvedores podem criar outros desenvolvedores.
                  </p>
                )}
              </div>
            </div>
            <Button type="submit" disabled={isSubmitting || (!userProfile?.is_dev && role === 'dev')}>
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <UserPlus className="mr-2 h-4 w-4" />
              )}
              Criar Usuário
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
};

export default UserManagement;