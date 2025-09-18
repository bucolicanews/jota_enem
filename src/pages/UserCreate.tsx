import { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useNavigate } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, ShieldAlert, Eye, EyeOff, PlusCircle, Pencil, Trash2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { requireAdmin } from '@/utils/permissions';
import From_create_user from './From_create_user';

interface Permissao {
  id: string;
  nome: string;
}

interface Empresa {
  id: string;
  nome: string;
}

interface UserProfile {
  id: string;
  email: string;
  nome: string;
  apelido: string;
  nivel_dificuldade: string;
  permissao_id: string;
  nome_permissao?: string;
  cod_empresa: string | null;
  nome_empresa?: string;
  bloqueado: boolean;
  ativo: boolean;
  data_criacao: string;
  nota_avaliacao: number;
  avatar_url?: string;
}

const UserAdmin = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingPermissions, setCheckingPermissions] = useState(true);
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [permissoes, setPermissoes] = useState<Permissao[]>([]);
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  
  // Estados para o formulário
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [nivelDificuldade, setNivelDificuldade] = useState('iniciante');
  const [permissaoSelecionadaId, setPermissaoSelecionadaId] = useState('');
  const [empresaSelecionadaId, setEmpresaSelecionadaId] = useState('');
  const [bloqueado, setBloqueado] = useState(false);

  // Estados para filtros da tabela
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPermissao, setFilterPermissao] = useState('all');
  const [filterEmpresa, setFilterEmpresa] = useState('all');
  const [filterBloqueado, setFilterBloqueado] = useState('all');

  const fetchPermissoes = useCallback(async () => {
    const { data, error } = await supabase.from('permissoes').select('id, nome');
    if (error) console.error('Erro ao buscar permissões:', error);
    else setPermissoes(data || []);
  }, []);

  const fetchEmpresas = useCallback(async () => {
    const { data, error } = await supabase.from('empresa').select('id, nome');
    if (error) console.error('Erro ao buscar empresas:', error);
    else setEmpresas(data || []);
  }, []);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('cliente')
      .select('*, permissoes(nome), empresa(nome)')
      .order('data_criacao', { ascending: false });

    if (error) {
      showError('Erro ao carregar usuários.');
      console.error('Erro ao buscar usuários:', error);
    } else {
      const usersWithNames = data.map((user: any) => ({
        ...user,
        nome_permissao: user.permissoes?.nome || 'N/A',
        nome_empresa: user.empresa?.nome || 'N/A'
      }));
      setUsers(usersWithNames);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const checkPermissionsAndFetchData = async () => {
      setCheckingPermissions(true);
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      const canAccess = await requireAdmin(user.id);
      setIsAdmin(canAccess);
      if (canAccess) {
        fetchPermissoes();
        fetchEmpresas();
        fetchUsers();
      }
      setCheckingPermissions(false);
    };
    checkPermissionsAndFetchData();
  }, [navigate, fetchPermissoes, fetchEmpresas, fetchUsers]);

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setNome('');
    setApelido('');
    setNivelDificuldade('iniciante');
    setPermissaoSelecionadaId('');
    setEmpresaSelecionadaId('');
    setBloqueado(false);
    setEditMode(false);
    setCurrentUserId(null);
  };

  const handleEditClick = (user: UserProfile) => {
    resetForm();
    setEditMode(true);
    setCurrentUserId(user.id);
    setEmail(user.email);
    setNome(user.nome);
    setApelido(user.apelido);
    setNivelDificuldade(user.nivel_dificuldade);
    setPermissaoSelecionadaId(user.permissao_id);
    setEmpresaSelecionadaId(user.cod_empresa || '');
    setBloqueado(user.bloqueado);
    setIsFormOpen(true);
  };

  const handleDelete = async (userId: string) => {
    if (!window.confirm('Tem certeza que deseja deletar este usuário? Esta ação não pode ser desfeita.')) return;
    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.admin.deleteUser(userId);
      if (authError) throw authError;
      showSuccess('Usuário deletado com sucesso!');
      fetchUsers();
    } catch (error: any) {
      showError(error.message || 'Erro ao deletar usuário');
      console.error('Erro detalhado:', error);
    } finally {
      setLoading(false);
    }
  };

  // ATUALIZADO: handleSubmit agora lida apenas com a edição.
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editMode || !currentUserId) return; // Proteção para garantir que só execute em modo de edição

    setLoading(true);
    try {
      const { error: updateError } = await supabase
        .from('cliente')
        .update({
          nome,
          apelido,
          nivel_dificuldade: nivelDificuldade,
          permissao_id: permissaoSelecionadaId,
          cod_empresa: empresaSelecionadaId || null,
          bloqueado,
          ativo: !bloqueado
        })
        .eq('id', currentUserId);

      if (updateError) throw updateError;
      
      showSuccess('Usuário atualizado com sucesso!');
      resetForm();
      setIsFormOpen(false);
      fetchUsers();
    } catch (error: any) {
      showError(error.message || 'Erro ao salvar usuário.');
      console.error('Erro detalhado:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const lowerCaseSearch = searchTerm.toLowerCase();
      const matchesSearch = searchTerm ? (
        user.nome.toLowerCase().includes(lowerCaseSearch) ||
        user.email.toLowerCase().includes(lowerCaseSearch) ||
        user.apelido.toLowerCase().includes(lowerCaseSearch)
      ) : true;

      const matchesPermissao = filterPermissao !== 'all' ? user.nome_permissao === filterPermissao : true;
      const matchesEmpresa = filterEmpresa !== 'all' ? user.cod_empresa === filterEmpresa : true;
      const matchesBloqueado = filterBloqueado !== 'all' ? user.bloqueado === (filterBloqueado === 'true') : true;

      return matchesSearch && matchesPermissao && matchesEmpresa && matchesBloqueado;
    });
  }, [users, searchTerm, filterPermissao, filterEmpresa, filterBloqueado]);

  if (checkingPermissions) {
    return <div className="flex items-center justify-center min-h-screen"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }

  if (!isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-destructive"><ShieldAlert className="h-12 w-12 mx-auto mb-4" />Acesso Negado</CardTitle>
            <CardDescription className="text-center">Apenas administradores podem acessar esta página.</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => navigate('/dashboard')}>Voltar para o Dashboard</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container max-w-7xl py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Gerenciar Usuários</h1>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm}><PlusCircle className="mr-2 h-4 w-4" /> Adicionar Usuário</Button>
          </DialogTrigger>
          {/* ATUALIZADO: Conteúdo do Dialog agora é condicional */}
          <DialogContent className="sm:max-w-[600px]">
            {editMode ? (
              <>
                {/* --- Formulário de EDIÇÃO --- */}
                <DialogHeader>
                  <DialogTitle>Editar Usuário</DialogTitle>
                  <DialogDescription>Altere os dados do usuário.</DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="password">Senha</Label>
                      <Input id="password" type="password" placeholder="Deixe em branco para não alterar" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nome">Nome Completo</Label>
                      <Input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome do usuário" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="apelido">Apelido</Label>
                      <Input id="apelido" value={apelido} onChange={(e) => setApelido(e.target.value)} placeholder="Apelido no chat" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="permissao_id">Permissão *</Label>
                      <Select value={permissaoSelecionadaId} onValueChange={setPermissaoSelecionadaId}>
                        <SelectTrigger><SelectValue placeholder="Selecione a permissão" /></SelectTrigger>
                        <SelectContent>
                          {permissoes.map(p => <SelectItem key={p.id} value={p.id}>{p.nome}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cod_empresa">Empresa</Label>
                      <Select value={empresaSelecionadaId} onValueChange={setEmpresaSelecionadaId}>
                        <SelectTrigger><SelectValue placeholder="Selecione a empresa" /></SelectTrigger>
                        <SelectContent>
                          {empresas.map(e => <SelectItem key={e.id} value={e.id}>{e.nome}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="nivel_dificuldade">Nível de Dificuldade</Label>
                      <Select value={nivelDificuldade} onValueChange={setNivelDificuldade}>
                        <SelectTrigger><SelectValue placeholder="Nível de Dificuldade" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="iniciante">Iniciante</SelectItem>
                          <SelectItem value="intermediario">Intermediário</SelectItem>
                          <SelectItem value="avancado">Avançado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="bloqueado" checked={bloqueado} onCheckedChange={setBloqueado} />
                      <Label htmlFor="bloqueado">Usuário Bloqueado</Label>
                    </div>
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Salvar Alterações
                  </Button>
                </form>
              </>
            ) : (
              <>
                {/* --- Componente para ADICIONAR novo usuário --- 
                
                INSERIR ABAIXO O FORMULARIO DE CADASTRO DE USUÁRIO
                
                */}
                  
                <From_create_user />
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="space-y-4">
        {/* Filtros da Tabela */}
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <Input
            placeholder="Buscar por nome, email ou apelido..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-auto flex-grow"
          />
          <Select value={filterPermissao} onValueChange={setFilterPermissao}>
            <SelectTrigger className="w-full md:w-[180px]"><SelectValue placeholder="Filtrar por permissão" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as Permissões</SelectItem>
              {permissoes.map(p => <SelectItem key={p.id} value={p.nome}>{p.nome}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filterEmpresa} onValueChange={setFilterEmpresa}>
            <SelectTrigger className="w-full md:w-[180px]"><SelectValue placeholder="Filtrar por empresa" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as Empresas</SelectItem>
              {empresas.map(e => <SelectItem key={e.id} value={e.id}>{e.nome}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filterBloqueado} onValueChange={setFilterBloqueado}>
            <SelectTrigger className="w-full md:w-[180px]"><SelectValue placeholder="Filtrar por status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os Status</SelectItem>
              <SelectItem value="true">Bloqueados</SelectItem>
              <SelectItem value="false">Ativos</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Tabela de Usuários */}
        <Card>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex justify-center items-center py-8"><Loader2 className="h-8 w-8 animate-spin" /></div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Permissão</TableHead>
                    <TableHead>Empresa</TableHead>
                    <TableHead>Bloqueado</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length > 0 ? filteredUsers.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.nome || user.apelido || 'N/A'}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>{user.nome_permissao}</TableCell>
                      <TableCell>{user.nome_empresa || 'N/A'}</TableCell>
                      <TableCell>{user.bloqueado ? 'Sim' : 'Não'}</TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEditClick(user)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(user.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">Nenhum usuário encontrado.</TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default UserAdmin;