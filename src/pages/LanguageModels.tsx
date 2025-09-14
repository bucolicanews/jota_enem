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
import { requireProAccess } from '@/utils/permissionCheck';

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
      if (!user) {
        navigate('/login');
        return;
      }

      const hasProAccess = await requireProAccess(user.id);
      if (!hasProAccess) {
        showError('Acesso negado. Você precisa ter plano Pro para gerenciar modelos de IA.');
        navigate('/dashboard');
        return;
      }

      setUser(user);
      fetchModels(user.id);
    };
    getUser();
  }, [navigate, fetchModels]);

  return (
    <div>Language Models Content</div>
  );
};

export default LanguageModels;