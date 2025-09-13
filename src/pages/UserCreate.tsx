import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, UserPlus, ArrowLeft } from 'lucide-react';
import { PasswordInput } from '@/components/ui/password-input';
import type { User as SupabaseUser } from '@supabase/supabase-js';

interface UserProfile {
  id: string;
  email: string | null;
  is_admin: boolean;
  is_dev: boolean;
  nome: string | null;
}

interface Permissao {
  id: string;
  nome: string;
  descricao: string | null;
}

const UserCreate = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<SupabaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [permissoes, setPermissoes] = useState<Permissao[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingPermissoes, setLoadingPermissoes] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [permissaoId, setPermissaoId] = useState('');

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
        showError('Acesso negado. Você não tem permissões para cadastrar usuários.');
        navigate('/dashboard');
        return;
      }

      setUserProfile(profile as UserProfile);
      setLoading(false);
    };
    checkPermissions();
  }, [navigate]);

  useEffect(() => {
    const fetchPermissoes = async () => {
      if (!userProfile) return;

      try {
        const { data, error } = await supabase
          .from('permissoes')
          .select('id, nome, descricao')
          .order('nome', { ascending: true });

        if (error) {
          console.error('Erro ao carregar permissões:', error);
          showError('Não foi possível carregar as permissões.');
          return;
        }

        setPermissoes(data as Permissao[]);
      } catch (error) {
        console.error('Erro ao carregar permissões:', error);
      } finally {
        setLoadingPermissoes(false);
      }
    };

    if (userProfile) {
      fetchPermissoes();
    }
  }, [userProfile]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !userProfile) return;

    // Verificar restrições de permissão - admin não pode criar dev
    const permissaoSelecionada = permissoes.find(p => p.id === permissaoId);
    if (userProfile.is_admin && permissaoSelecionada?.nome === 'dev') {
      showError('Administradores não podem criar usuários desenvolvedores.');
      return;
    }

    if (!email || !password || !nome || !permissaoId) {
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
        // Determinar se é admin ou dev baseado na permissão selecionada
        const permissao = permissoes.find(p => p.id === permissaoId);
        const is_admin = permissao?.nome === 'admin';
        const is_dev = permissao?.nome === 'dev';

        // Criar perfil com a role apropriada
        const { error: profileError } = await supabase
          .from('cliente')
          .insert({
            id: authData.user.id,
            email,
            nome,
            apelido: apelido || null,
            permissao_id: permissaoId,
            is_admin,
            is_dev,
            nivel_dificuldade: 'iniciante',
            nota_avaliacao: 0.00,
            ativo: true,
            bloqueado: false
          });

        if (profileError) {
          throw profileError;
        }

        showSuccess('Usuário criado com sucesso!');
        // Limpar formulário
        setEmail('');
        setPassword('');
        setNome('');
        setApelido('');
        setPermissaoId('');
      }
    } catch (error: any) {
      showError(`Erro ao criar usuário: ${error.message}`);
      console.error('Erro ao criar usuário:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Carregando...</div>;
  }

  return (
    <div className="container mx-auto py-8">
      <div className="flex items-center mb-6">
        <Button variant="ghost" onClick={() => navigate('/dashboard')} className="mr-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Voltar
        </Button>
        <h1 className="text-2xl font-bold">Cadastrar Novo Usuário</h1>
      </div>

      <Card className="max-w-2xl mx-auto">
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
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="permissao">Permissão do Usuário</Label>
                <Select value={permissaoId} onValueChange={setPermissaoId} disabled={loadingPermissoes}>
                  <SelectTrigger id="permissao">
                    <SelectValue placeholder={loadingPermissoes ? "Carregando permissões..." : "Selecione a permissão"} />
                  </SelectTrigger>
                  <SelectContent>
                    {permissoes
                      .filter(permissao => 
                        userProfile?.is_dev || permissao.nome !== 'dev'
                      )
                      .map((permissao) => (
                        <SelectItem key={permissao.id} value={permissao.id}>
                          {permissao.nome} {permissao.descricao && `- ${permissao.descricao}`}
                        </SelectItem>
                      ))
                    }
                  </SelectContent>
                </Select>
                {!userProfile?.is_dev && permissoes.some(p => p.nome === 'dev' && p.id === permissaoId) && (
                  <p className="text-sm text-red-500 mt-1">
                    Apenas desenvolvedores podem criar outros desenvolvedores.
                  </p>
                )}
              </div>
            </div>
            <Button type="submit" disabled={isSubmitting || loadingPermissoes} className="w-full">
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
    </div>
  );
};

export default UserCreate;