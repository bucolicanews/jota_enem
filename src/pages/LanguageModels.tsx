import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useNavigate, Link } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { ArrowLeft, Trash2, PlusCircle, Loader2, Pencil, Wand2 } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { EditModelDialog } from '@/components/EditModelDialog';
import { cn } from '@/lib/utils';
import { PasswordInput } from '@/components/ui/password-input';

interface LanguageModel {
  id: string;
  provider: string;
  api_key: string;
  created_at: string;
  model_name: string | null;
  model_variant: string | null;
  is_active: boolean;
}

const MODEL_VARIANTS: Record<string, string[]> = {
  OpenAI: ['gpt-4o', 'gpt-4-turbo', 'gpt-4', 'gpt-3.5-turbo'],
  'Google Gemini': ['gemini-1.5-pro-latest', 'gemini-1.5-flash-latest', 'gemini-1.0-pro'],
  Anthropic: ['claude-3.5-sonnet-20240620', 'claude-3-opus-20240229', 'claude-3-sonnet-20240229', 'claude-3-haiku-20240307'],
};

const LanguageModels = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [models, setModels] = useState<LanguageModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [provider, setProvider] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [modelName, setModelName] = useState('');
  const [modelVariant, setModelVariant] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testingModelId, setTestingModelId] = useState<string | null>(null);
  const [isUpdatingActiveState, setIsUpdatingActiveState] = useState(false);
  const [editingModel, setEditingModel] = useState<LanguageModel | null>(null);

  const fetchModels = useCallback(async (userId: string) => {
    setLoading(true);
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

  useEffect(() => {
    setModelVariant('');
  }, [provider]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !provider || !apiKey || !modelName || !modelVariant) {
      showError('Por favor, preencha todos os campos.');
      return;
    }
    setIsSubmitting(true);

    const { error } = await supabase.from('language_models').insert({
      user_id: user.id,
      provider,
      api_key: apiKey,
      model_name: modelName,
      model_variant: modelVariant,
    });

    if (error) {
      showError('Erro ao salvar a chave de API.');
    } else {
      showSuccess('Chave de API salva com sucesso!');
      setProvider('');
      setApiKey('');
      setModelName('');
      setModelVariant('');
      fetchModels(user.id);
    }
    setIsSubmitting(false);
  };

  const handleDelete = async (modelId: string) => {
    const { error } = await supabase.from('language_models').delete().eq('id', modelId);
    if (error) {
      showError('Erro ao deletar a chave de API.');
    } else {
      showSuccess('Chave de API deletada com sucesso!');
      setModels(models.filter(m => m.id !== modelId));
    }
  };

  const handleSetActive = async (modelToToggle: LanguageModel) => {
    if (!user || isUpdatingActiveState) return;
    setIsUpdatingActiveState(true);

    const newActiveState = !modelToToggle.is_active;

    // If activating, first deactivate all others
    if (newActiveState) {
        const { error: deactivateError } = await supabase
            .from('language_models')
            .update({ is_active: false })
            .eq('user_id', user.id);

        if (deactivateError) {
            showError('Erro ao desativar modelos existentes.');
            setIsUpdatingActiveState(false);
            return;
        }
    }

    // Then, set the new state for the toggled model
    const { error: updateError } = await supabase
        .from('language_models')
        .update({ is_active: newActiveState })
        .eq('id', modelToToggle.id);

    if (updateError) {
        showError('Erro ao atualizar o status do modelo.');
    } else {
        await fetchModels(user.id);
    }

    setIsUpdatingActiveState(false);
  };

  const handleTest = async (modelId: string) => {
    setTestingModelId(modelId);
    try {
      const { data, error } = await supabase.functions.invoke('test-llm-key', {
        body: { modelId },
      });

      if (error) throw new Error(error.message);

      if (data.success) {
        showSuccess(data.message);
      } else {
        showError(data.message || 'Ocorreu um erro desconhecido.');
      }
    } catch (err: any) {
      showError(`Falha ao testar a conexão: ${err.message}`);
    } finally {
      setTestingModelId(null);
    }
  };

  if (loading && !user) {
    return <div>Carregando...</div>;
  }

  return (
    <>
      <EditModelDialog
        isOpen={!!editingModel}
        onClose={() => setEditingModel(null)}
        model={editingModel}
        onSuccess={() => {
          if (user) fetchModels(user.id);
        }}
      />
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
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="model-name">Nome da IA</Label>
                    <Input id="model-name" value={modelName} onChange={(e) => setModelName(e.target.value)} placeholder="Ex: Assistente de Redação" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="provider">Provedor</Label>
                    <Select value={provider} onValueChange={setProvider}>
                      <SelectTrigger id="provider"><SelectValue placeholder="Selecione o provedor" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="OpenAI">OpenAI</SelectItem>
                        <SelectItem value="Google Gemini">Google Gemini</SelectItem>
                        <SelectItem value="Anthropic">Anthropic (Claude)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="model-variant">Modelo Específico</Label>
                    <Select value={modelVariant} onValueChange={setModelVariant} disabled={!provider}>
                      <SelectTrigger id="model-variant"><SelectValue placeholder="Primeiro, escolha um provedor" /></SelectTrigger>
                      <SelectContent>
                        {provider && MODEL_VARIANTS[provider]?.map((variant) => (<SelectItem key={variant} value={variant}>{variant}</SelectItem>))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="api-key">Chave de API</Label>
                    <PasswordInput id="api-key" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="Cole sua chave de API aqui" />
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
              {loading ? (
                <div className="flex justify-center items-center py-8">
                  <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
                </div>
              ) : models.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Ativo</TableHead>
                      <TableHead>Nome da IA</TableHead>
                      <TableHead>Provedor</TableHead>
                      <TableHead>Modelo</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {models.map((model) => (
                      <TableRow key={model.id}>
                        <TableCell>
                          <Switch
                            checked={model.is_active}
                            onCheckedChange={() => handleSetActive(model)}
                            disabled={isUpdatingActiveState}
                            aria-label="Definir como modelo ativo"
                            className={cn(
                              'data-[state=checked]:bg-green-500',
                              'data-[state=unchecked]:bg-red-500'
                            )}
                          />
                        </TableCell>
                        <TableCell className="font-medium">{model.model_name}</TableCell>
                        <TableCell>{model.provider}</TableCell>
                        <TableCell>{model.model_variant}</TableCell>
                        <TableCell className="text-right space-x-1">
                          <Button variant="ghost" size="icon" onClick={() => setEditingModel(model)}>
                            <Pencil className="h-4 w-4 text-blue-500" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleTest(model.id)}
                            disabled={testingModelId === model.id}
                          >
                            {testingModelId === model.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Wand2 className="h-4 w-4 text-green-500" />
                            )}
                          </Button>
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
    </>
  );
};

export default LanguageModels;