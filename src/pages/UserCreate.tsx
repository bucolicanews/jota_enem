import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { useNavigate } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, ArrowLeft, ShieldAlert, Eye, EyeOff } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { checkUserPermissions, requirePermission, UserPermissions } from '@/utils/permissionCheck'; // Updated import

interface Permissao {
  id: string;
  nome: string;
}

const UserCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userPermissions, setUserPermissions] = useState<UserPermissions | null>(null);
  const [checkingPermissions, setCheckingPermissions] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [nivelDificuldade, setNivelDificuldade] = useState('iniciante');
  const [permissaoSelecionada, setPermissaoSelecionada] = useState('');
  const [bloqueado, setBloqueado] = useState(false);

  // Permissões fixas com IDs correspondentes
  const permissoes: Permissao[] = [
    { id: 'free', nome: 'Free' },
    { id: 'pro', nome: 'Pro' },
    { id: 'admin', nome: 'Admin' },
    { id: 'dev', nome: 'Dev' }
  ];

  useEffect(() => {
    const checkUserAccess = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setCurrentUser(user);

      const permissions = await checkUserPermissions(user.id);
      setUserPermissions(permissions);

      if (!permissions.canAccessUserCreate) {
        showError('Acesso negado. Você não tem permissão para criar usuários.');
        navigate('/dashboard');
        return;
      }
      
      setCheckingPermissions(false);
    };

    checkUserAccess();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password || !permissaoSelecionada) {
      showError('Email, senha e tipo de permissão são obrigatórios.');
      return;
    }

    if (password.length < 6) {
      showError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);

    try {
      // Verificar se o usuário atual ainda tem permissão para criar o tipo de usuário selecionado
      if (!userPermissions) throw new Error('Permissões do usuário não carregadas.');

      const targetPermission = permissaoSelecionada;
      let canCreate = false;
      if (targetPermission === 'Dev' && userPermissions.canCreateDevUsers) canCreate = true;
      else if (targetPermission === 'Admin' && userPermissions.canCreateAdminUsers) canCreate = true;
      else if (targetPermission === 'Pro' && userPermissions.canCreateProUsers) canCreate = true;
      else if (targetPermission === 'Free' && userPermissions.canCreateFreeUsers) canCreate = true;

      if (!canCreate) {
        throw new Error(`Você não tem permissão para criar usuários do tipo "${targetPermission}".`);
      }

      // Primeiro criar usuário no Auth
      const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { full_name: nome }
      });

      if (authError) throw authError;

      // Buscar o ID da permissão na tabela permissoes baseado no nome
      let permissaoId = null;
      const { data: permissaoData, error: permissaoError } = await supabase
        .from('permissoes')
        .select('id')
        .eq('nome', permissaoSelecionada)
        .single();

      if (!permissaoError && permissaoData) {
        permissaoId = permissaoData.id;
      } else {
        console.warn(`Permissão '${permissaoSelecionada}' não encontrada na tabela 'permissoes'.`);
      }

      // Determinar se o novo usuário será admin/dev baseado na permissão selecionada
      const seráAdmin = (permissaoSelecionada === 'Admin' || permissaoSelecionada === 'Dev');
      const seráDev = (permissaoSelecionada === 'Dev');

      // Criar perfil na tabela cliente
      const { error: clienteError } = await supabase
        .from('cliente')
        .insert({
          id: authData.user.id,
          email,
          nome: nome || '',
          apelido: apelido || '',
          nivel_dificuldade: nivelDificuldade || 'iniciante',
          permissao_id: permissaoId,
          is_admin: seráAdmin,
          is_dev: seráDev,
          bloqueado: bloqueado || false,
          ativo: true,
          data_criacao: new Date().toISOString()
        });

      if (clienteError) {
        // Rollback: deletar usuário do Auth se falhar ao criar perfil
        await supabase.auth.admin.deleteUser(authData.user.id);
        throw clienteError;
      }

      showSuccess('Usuário cadastrado com sucesso!');
      
      // Limpar formulário após sucesso
      setEmail('');
      setPassword('');
      setNome('');
      setApelido('');
      setNivelDificuldade('iniciante');
      setPermissaoSelecionada('');
      setBloqueado(false);

    } catch (error: any) {
      showError(error.message || 'Erro ao cadastrar usuário');
      console.error('Erro detalhado:', error);
    } finally {
      setLoading(false);
    }
  };

  if (checkingPermissions) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!userPermissions?.canAccessUserCreate) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-destructive">
              <ShieldAlert className="h-12 w-12 mx-auto mb-4" />
              Acesso Negado
            </CardTitle>
            <CardDescription className="text-center">
              Você não tem permissão para acessar esta página.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => navigate('/dashboard')}>
              Voltar para o Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl py-8">
      <Button 
        variant="ghost" 
        onClick={() => navigate('/dashboard')} 
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Voltar para o Dashboard
      </Button>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Cadastrar Novo Usuário</CardTitle>
          <CardDescription>
            Preencha os dados para criar um novo usuário no sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="exemplo@email.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha * (mínimo 6 caracteres)</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="••••••••"
                    className="pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span className="sr-only">
                      {showPassword ? "Ocultar senha" : "Mostrar senha"}
                    </span>
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="nome">Nome Completo</Label>
                <Input
                  id="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Nome do usuário"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="apelido">Apelido</Label>
                <Input
                  id="apelido"
                  value={apelido}
                  onChange={(e) => setApelido(e.target.value)}
                  placeholder="Como será chamado no chat"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="nivelDificuldade">Nível de Dificuldade</Label>
                <select
                  id="nivelDificuldade"
                  value={nivelDificuldade}
                  onChange={(e) => setNivelDificuldade(e.target.value)}
                  className="w-full px-3 py-2 border rounded-md"
                >
                  <option value="iniciante">Iniciante</option>
                  <option value="intermediario">Intermediário</option>
                  <option value="avancado">Avançado</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label>Tipo de Permissão *</Label>
                <RadioGroup
                  value={permissaoSelecionada}
                  onValueChange={setPermissaoSelecionada}
                  className="space-y-2"
                  required
                >
                  {permissoes.map((permissao) => {
                    const canSelect = 
                      (permissao.nome === 'Dev' && userPermissions?.canCreateDevUsers) ||
                      (permissao.nome === 'Admin' && userPermissions?.canCreateAdminUsers) ||
                      (permissao.nome === 'Pro' && userPermissions?.canCreateProUsers) ||
                      (permissao.nome === 'Free' && userPermissions?.canCreateFreeUsers);

                    return (
                      <div key={permissao.id} className="flex items-center space-x-2">
                        <RadioGroupItem value={permissao.nome} id={permissao.id} disabled={!canSelect} />
                        <Label htmlFor={permissao.id} className={`cursor-pointer ${!canSelect ? 'text-muted-foreground opacity-70' : ''}`}>
                          {permissao.nome}
                        </Label>
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>
            </div>

            <div className="space-y-4 border-t pt-4">
              <h3 className="font-semibold">Status do Usuário</h3>
              
              <div className="flex items-center space-x-2">
                <Switch
                  id="bloqueado"
                  checked={bloqueado}
                  onCheckedChange={setBloqueado}
                />
                <Label htmlFor="bloqueado">Usuário Bloqueado</Label>
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Cadastrar Usuário
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserCreate;