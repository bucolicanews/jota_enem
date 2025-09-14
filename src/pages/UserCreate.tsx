import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useNavigate } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, ArrowLeft, ShieldAlert, Eye, EyeOff } from 'lucide-react';
import type { User } from '@supabase/supabase-js';

const UserCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDev, setIsDev] = useState(false);
  const [checkingPermissions, setCheckingPermissions] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  
  // Dados do formulário
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [nivelDificuldade, setNivelDificuldade] = useState('iniciante');
  const [isAdminForm, setIsAdminForm] = useState(false);
  const [isDevForm, setIsDevForm] = useState(false);
  const [bloqueado, setBloqueado] = useState(false);

  useEffect(() => {
    const checkPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUser(user);

      const { data: profile, error } = await supabase
        .from('cliente')
        .select('is_admin, is_dev')
        .eq('id', user.id)
        .single();

      if (error) {
        console.error('Erro ao verificar permissões:', error);
        setIsAdmin(false);
        setIsDev(false);
      } else if (profile) {
        setIsAdmin(profile.is_admin || false);
        setIsDev(profile.is_dev || false);
      }
      
      setCheckingPermissions(false);
    };

    checkPermissions();
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      showError('Email e senha são obrigatórios.');
      return;
    }

    setLoading(true);

    try {
      // 1. Criar usuário no Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: nome,
          }
        }
      });

      if (authError) {
        // Tratamento específico para limite de cadastro
        if (authError.message.includes('50 seconds') || authError.message.includes('rate limit')) {
          throw new Error('Por motivos de segurança, aguarde 50 segundos antes de criar outro usuário.');
        }
        throw new Error(authError.message);
      }

      if (!authData.user) {
        throw new Error('Erro ao criar usuário');
      }

      // 2. Criar perfil na tabela cliente
      const { error: profileError } = await supabase
        .from('cliente')
        .insert({
          id: authData.user.id,
          email,
          nome,
          apelido,
          nivel_dificuldade: nivelDificuldade,
          is_admin: isAdminForm,
          is_dev: isDevForm,
          bloqueado,
          ativo: true
        });

      if (profileError) {
        // Se der erro no perfil, tentar deletar o usuário do auth
        await supabase.auth.admin.deleteUser(authData.user.id);
        throw new Error(profileError.message);
      }

      showSuccess('Usuário cadastrado com sucesso!');
      // Limpar formulário após sucesso
      setEmail('');
      setPassword('');
      setNome('');
      setApelido('');
      setNivelDificuldade('iniciante');
      setIsAdminForm(false);
      setIsDevForm(false);
      setBloqueado(false);

    } catch (error: any) {
      showError(error.message || 'Erro ao cadastrar usuário');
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

  if (!isAdmin && !isDev) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-destructive">
              <ShieldAlert className="h-12 w-12 mx-auto mb-4" />
              Acesso Negado
            </CardTitle>
            <CardDescription className="text-center">
              Apenas administradores e desenvolvedores podem acessar esta página.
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
                <Label htmlFor="password">Senha *</Label>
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
                <Select value={nivelDificuldade} onValueChange={setNivelDificuldade}>
                  <SelectTrigger id="nivelDificuldade">
                    <SelectValue placeholder="Selecione o nível" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="iniciante">Iniciante</SelectItem>
                    <SelectItem value="intermediario">Intermediário</SelectItem>
                    <SelectItem value="avancado">Avançado</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-4 border-t pt-4">
              <h3 className="font-semibold">Permissões e Status</h3>
              
              <div className="flex items-center space-x-2">
                <Switch
                  id="isAdmin"
                  checked={isAdminForm}
                  onCheckedChange={setIsAdminForm}
                />
                <Label htmlFor="isAdmin">É Administrador</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Switch
                  id="isDev"
                  checked={isDevForm}
                  onCheckedChange={setIsDevForm}
                />
                <Label htmlFor="isDev">É Desenvolvedor</Label>
              </div>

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