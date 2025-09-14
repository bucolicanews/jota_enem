import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, PlusCircle, Trash2, TestTube } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { requireProAccess } from '@/utils/permissions';

const LanguageModels = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [models, setModels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [testingModelId, setTestingModelId] = useState<string | null>(null);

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
      setModels(data || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      // A checagem de permissão foi removida daqui, pois já é feita pelo ProtectedRoute.
      if (user) {
        setUser(user);
        fetchModels(user.id);
      } else {
        navigate('/login');
      }
    };
    getUser();
  }, [navigate, fetchModels]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Modelos de Linguagem</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Suas chaves de API</CardTitle>
          <CardDescription>Gerencie suas chaves de API para uso em modelos de IA.</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center h-40">
              <Loader2 className="h-8 w-8 animate-spin" />
            </div>
          ) : models.length > 0 ? (
            <p>Modelos carregados. Em breve, a funcionalidade de listagem estará aqui.</p>
          ) : (
            <p>Nenhum modelo encontrado. Comece adicionando um novo modelo.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default LanguageModels;
