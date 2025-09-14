import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, PlusCircle, Pencil, Trash2, Shield } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

interface Permissao {
  id: string;
  nome: string;
  descricao: string | null;
  created_at: string;
  updated_at: string;
}

const AdminPermissoes = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isDev, setIsDev] = useState(false);
  const [permissoes, setPermissoes] = useState<Permissao[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [editMode, setEditMode] = useState(false);
  const [currentPermissao, setCurrentPermissao] = useState<Permissao | null>(null);
  const [nome, setNome] = useState('');
  const [descricao, setDescricao] = useState('');

  const fetchPermissoes = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('permissoes')
      .select('*')
      .order('nome', { ascending: true });

    if (error) {
      showError('Erro ao carregar permissões.');
      console.error('Error fetching permissoes:', error);
    } else {
      setPermissoes(data as Permissao[]);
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

      const { data: profile, error } = await supabase
        .from('cliente')
        .select('is_dev')
        .eq('id', user.id)
        .single();

      if (error || !profile?.is_dev) {
        showError('Acesso negado. Apenas desenvolvedores podem gerenciar permissões.');
        navigate('/dashboard');
        return;
      }
      setIsDev(true);
      fetchPermissoes();
    };
    checkPermissions();
  }, [navigate, fetchPermissoes]);

  const resetForm = () => {
    setNome('');
    setDescricao('');
    setEditMode(false);
    setCurrentPermissao(null);
  };

  const handleEditClick = (permissao: Permissao) => {
    setEditMode(true);
    setCurrentPermissao(permissao);
    setNome(permissao.nome);
    setDescricao(permissao.descricao || '');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isDev) {
      showError('Acesso negado.');
      return;
    }
    if (!nome) {
      showError('Por favor, preencha o nome da permissão.');
      return;
    }

    setIsSubmitting(true);
    const permissaoData = {
      nome,
      descricao: descricao || null,
      updated_at: new Date().toISOString()
    };

    let error = null;
    if (editMode && currentPermissao) {
      const { error: updateError } = await supabase
        .from('permissoes')
        .update(permissaoData)
        .eq('id', currentPermissao.id);
      error = updateError;
    } else {
      const { error: insertError } = await supabase
        .from('permissoes')
        .insert(permissaoData);
      error = insertError;
    }

    if (error) {
      showError(`Erro ao ${editMode ? 'atualizar' : 'adicionar'} permissão: ${error.message}`);
      console.error('Submit error:', error);
    } else {
      showSuccess(`Permissão ${editMode ? 'atualizada' : 'adicionada'} com sucesso!`);
      resetForm();
      fetchPermissoes();
    }
    setIsSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (!user || !isDev) {
      showError('Acesso negado.');
      return;
    }
    if (!window.confirm('Tem certeza que deseja deletar esta permissão?')) return;

    // Verificar se há usuários usando esta permissão
    const { data: usuarios, error: checkError } = await supabase
      .from('cliente')
      .select('id')
      .eq('permissao_id', id)
      .limit(1);

    if (checkError) {
      showError('Erro ao verificar usuários.');
      return;
    }

    if (usuarios && usuarios.length > 0) {
      showError('Não é possível deletar esta permissão. Existem usuários vinculados a ela.');
      return;
    }

    const { error } = await supabase
      .from('permissoes')
      .delete()
      .eq('id', id);

    if (error) {
      showError(`Erro ao deletar permissão: ${error.message}`);
      console.error('Delete error:', error);
    } else {
      showSuccess('Permissão deletada com sucesso!');
      fetchPermissoes();
    }
  };

  if (!isDev) {
    return <div>Verificando permissões...</div>;
  }

  return (
    <main className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>{editMode ? 'Editar Permissão' : 'Adicionar Nova Permissão'}</CardTitle>
          <CardDescription>Gerencie as permissões do sistema. Apenas desenvolvedores podem modificar permissões.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome da Permissão</Label>
                <Input 
                  id="nome" 
                  value={nome} 
                  onChange={(e) => setNome(e.target.value)} 
                  required 
                  placeholder="Ex: moderador, empresa, relatorios"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="descricao">Descrição</Label>
                <Textarea 
                  id="descricao" 
                  value={descricao} 
                  onChange={(e) => setDescricao(e.target.value)} 
                  placeholder="Descreva as capacidades desta permissão"
                  rows={3}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editMode ? 'Salvar Alterações' : 'Adicionar Permissão'}
              </Button>
              {editMode && (
                <Button type="button" variant="outline" onClick={resetForm} disabled={isSubmitting}>
                  Cancelar Edição
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Permissões do Sistema</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
            </div>
          ) : permissoes.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Descrição</TableHead>
                  <TableHead>Criada em</TableHead>
                  <TableHead>Atualizada em</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {permissoes.map((permissao) => (
                  <TableRow key={permissao.id}>
                    <TableCell className="font-medium">{permissao.nome}</TableCell>
                    <TableCell>{permissao.descricao || '-'}</TableCell>
                    <TableCell>{new Date(permissao.created_at).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell>{new Date(permissao.updated_at).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell className="text-right space-x-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEditClick(permissao)}>
                        <Pencil className="h-4 w-4 text-blue-500" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(permissao.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center text-gray-500 py-8">Nenhuma permissão cadastrada.</p>
          )}
        </CardContent>
      </Card>
    </main>
  );
};

export default AdminPermissoes;