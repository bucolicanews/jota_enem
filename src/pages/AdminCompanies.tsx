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
import { Loader2, PlusCircle, Pencil, Trash2, Building2 } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

interface Empresa {
  id: string;
  nome: string;
  cnpj: string;
  endereco?: string;
  telefone?: string;
  ativo: boolean;
  data_inscricao: string;
}

const AdminCompanies = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [empresas, setEmpresas] = useState<Empresa[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [editMode, setEditMode] = useState(false);
  const [currentEmpresa, setCurrentEmpresa] = useState<Empresa | null>(null);
  const [nome, setNome] = useState('');
  const [cnpj, setCnpj] = useState('');
  const [endereco, setEndereco] = useState('');
  const [telefone, setTelefone] = useState('');
  const [ativo, setAtivo] = useState(true);

  const fetchEmpresas = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('empresa')
      .select('*')
      .order('data_inscricao', { ascending: false });

    if (error) {
      showError('Erro ao carregar empresas.');
      console.error('Error fetching empresas:', error);
    } else {
      setEmpresas(data as Empresa[]);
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
      fetchEmpresas();
    };
    checkAdmin();
  }, [navigate, fetchEmpresas]);

  const resetForm = () => {
    setNome('');
    setCnpj('');
    setEndereco('');
    setTelefone('');
    setAtivo(true);
    setEditMode(false);
    setCurrentEmpresa(null);
  };

  const handleEditClick = (empresa: Empresa) => {
    setEditMode(true);
    setCurrentEmpresa(empresa);
    setNome(empresa.nome);
    setCnpj(empresa.cnpj);
    setEndereco(empresa.endereco || '');
    setTelefone(empresa.telefone || '');
    setAtivo(empresa.ativo);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) {
      showError('Acesso negado.');
      return;
    }
    if (!nome || !cnpj) {
      showError('Por favor, preencha nome e CNPJ.');
      return;
    }

    setIsSubmitting(true);
    const empresaData = {
      nome,
      cnpj,
      endereco: endereco || null,
      telefone: telefone || null,
      ativo
    };

    let error = null;
    if (editMode && currentEmpresa) {
      const { error: updateError } = await supabase
        .from('empresa')
        .update(empresaData)
        .eq('id', currentEmpresa.id);
      error = updateError;
    } else {
      const { error: insertError } = await supabase
        .from('empresa')
        .insert(empresaData);
      error = insertError;
    }

    if (error) {
      showError(`Erro ao ${editMode ? 'atualizar' : 'adicionar'} empresa: ${error.message}`);
      console.error('Submit error:', error);
    } else {
      showSuccess(`Empresa ${editMode ? 'atualizada' : 'adicionada'} com sucesso!`);
      resetForm();
      fetchEmpresas();
    }
    setIsSubmitting(false);
  };

  const handleDelete = async (id: string) => {
    if (!user || !isAdmin) {
      showError('Acesso negado.');
      return;
    }
    if (!window.confirm('Tem certeza que deseja deletar esta empresa?')) return;

    const { error } = await supabase
      .from('empresa')
      .delete()
      .eq('id', id);

    if (error) {
      showError(`Erro ao deletar empresa: ${error.message}`);
      console.error('Delete error:', error);
    } else {
      showSuccess('Empresa deletada com sucesso!');
      fetchEmpresas();
    }
  };

  const handleToggleStatus = async (empresaId: string, currentStatus: boolean) => {
    setIsSubmitting(true);
    const { error } = await supabase
      .from('empresa')
      .update({ ativo: !currentStatus })
      .eq('id', empresaId);

    if (error) {
      showError(`Erro ao ${currentStatus ? 'desativar' : 'ativar'} empresa: ${error.message}`);
      console.error('Toggle status error:', error);
    } else {
      showSuccess(`Empresa ${currentStatus ? 'desativada' : 'ativada'} com sucesso!`);
      fetchEmpresas();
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
          <CardTitle>{editMode ? 'Editar Empresa' : 'Adicionar Nova Empresa'}</CardTitle>
          <CardDescription>Gerencie as empresas cadastradas no sistema.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome da Empresa</Label>
                <Input id="nome" value={nome} onChange={(e) => setNome(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cnpj">CNPJ</Label>
                <Input id="cnpj" value={cnpj} onChange={(e) => setCnpj(e.target.value)} required placeholder="00.000.000/0000-00" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endereco">Endereço</Label>
                <Input id="endereco" value={endereco} onChange={(e) => setEndereco(e.target.value)} placeholder="Opcional" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefone">Telefone</Label>
                <Input id="telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} placeholder="Opcional" />
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="ativo"
                  checked={ativo}
                  onCheckedChange={setAtivo}
                />
                <Label htmlFor="ativo">Ativa</Label>
              </div>
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editMode ? 'Salvar Alterações' : 'Adicionar Empresa'}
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
          <CardTitle>Empresas Cadastradas</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
            </div>
          ) : empresas.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>CNPJ</TableHead>
                  <TableHead>Endereço</TableHead>
                  <TableHead>Telefone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Data de Inscrição</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {empresas.map((empresa) => (
                  <TableRow key={empresa.id}>
                    <TableCell className="font-medium">{empresa.nome}</TableCell>
                    <TableCell>{empresa.cnpj}</TableCell>
                    <TableCell>{empresa.endereco || '-'}</TableCell>
                    <TableCell>{empresa.telefone || '-'}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        empresa.ativo 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {empresa.ativo ? 'Ativa' : 'Inativa'}
                      </span>
                    </TableCell>
                    <TableCell>{new Date(empresa.data_inscricao).toLocaleDateString('pt-BR')}</TableCell>
                    <TableCell className="text-right space-x-1">
                      <Button variant="ghost" size="icon" onClick={() => handleEditClick(empresa)}>
                        <Pencil className="h-4 w-4 text-blue-500" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleToggleStatus(empresa.id, empresa.ativo)}
                        disabled={isSubmitting}
                      >
                        {empresa.ativo ? (
                          <span className="text-red-500">✕</span>
                        ) : (
                          <span className="text-green-500">✓</span>
                        )}
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDelete(empresa.id)}>
                        <Trash2 className="h-4 w-4 text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <p className="text-center text-gray-500 py-8">Nenhuma empresa cadastrada.</p>
          )}
        </CardContent>
      </Card>
    </main>
  );
};

export default AdminCompanies;