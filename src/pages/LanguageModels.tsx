import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useNavigate, Link } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { ArrowLeft, Trash2, KeyRound, PlusCircle } from 'lucide-react';
import type { User } from '@supabase/supabase-js';

interface LanguageModel {
  id: string;
  provider: string;
  api_key: string;
  created_at: string;
}

const LanguageModels = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [models, setModels] = useState<LanguageModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [provider, setProvider] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchModels = useCallback(async (userId: string) => {
    const { data, error } = await supabase
      .from('language_models')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      showError('Erro ao carregar modelos.');
      console.error('Error fetching models:', error);
    } else {
      setModels(data as LanguageModel[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const getUserAndModels = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
      } else {
        setUser(user);
        fetchModels(user.id);
      }
    };
    getUserAndModels();
  }, [navigate, fetchModels]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !provider || !apiKey) {
      showError('Por favor, preencha todos os campos.');
      return;
    }
    setIsSubmitting(true);

    const { error } = await supabase.from('language_models').insert({
      user_id: user.id,
      provider,
      api_key: apiKey,
    });

    if (error) {
      showError('Erro ao salvar a chave de API.');
      console.error('Insert error:', error);
    } else {
      showSuccess('Chave de API salva com sucesso!');
      setProvider('');
      setApiKey('');
      fetchModels(user.id);
    }
    setIsSubmitting(false);
  };

  const handleDelete = async (modelId: string) => {
    const { error } = await supabase
      .from('language_models')
      .delete()
      .eq('id', modelId);

    if (error) {
      showError('Erro ao deletar a chave de API.');
      console.error('Delete error:', error);
    } else {
      showSuccess('Chave de API deletada com sucesso!');
      setModels(models.filter(m => m.id !== modelId));
    }
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Modelos de IA</h1>
        <Link to="/dashboard" className="text-sm text-blue-600 hover:underline flex items-center justify-center gap-2">
          <ArrowLeft size={16} />
          Voltar para o Painel
        </Link>
      </header>

      <main className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Adicionar Nova Chave de API</CardTitle>
            <CardDescription>Cadastre suas chaves de API para usar os modelos de linguagem.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="provider">Provedor</Label>
                  <Select value={provider} onValueChange={setProvider}>
                    <SelectTrigger id="provider">
                      <SelectValue placeholder="Selecione o provedor" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="OpenAI">OpenAI</SelectItem>
                      <SelectItem value="Google Gemini">Google Gemini</SelectItem>
                      <SelectItem value="Anthropic">Anthropic (Claude)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="api-key">Chave de API</Label>
                  <Input
                    id="api-key"
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder="Cole sua chave de API aqui"
                  />
                </div>
              </div>
              <Button type="submit" disabled={isSubmitting}>
                <PlusCircle className="mr-2 h-4 w-4" />
                {isSubmitting ? 'Salvando...' : 'Salvar Chave'}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Chaves Cadastradas</CardTitle>
          </CardHeader>
          <CardContent>
            {models.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Provedor</TableHead>
                    <TableHead>Chave de API</TableHead>
                    <TableHead>Data de Cadastro</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {models.map((model) => (
                    <TableRow key={model.id}>
                      <TableCell className="font-medium">{model.provider}</TableCell>
                      <TableCell className="font-mono">••••••••••••••••••••</TableCell>
                      <TableCell>{new Date(model.created_at).toLocaleDateString('pt-BR')}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(model.id)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-center text-gray-500 py-8">Nenhuma chave de API cadastrada.</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default LanguageModels;