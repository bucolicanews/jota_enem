import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, Upload, Download, Trash2 } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { requireProAccess } from '@/utils/permissionCheck';

const Documents = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const fetchDocuments = useCallback(async (userId: string) => {
    setLoading(true);
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      showError('Erro ao carregar documentos.');
      console.error('Error fetching documents:', error);
    } else {
      setDocuments(data || []);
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
        showError('Acesso negado. Você precisa ter plano Pro para acessar documentos.');
        navigate('/dashboard');
        return;
      }

      setUser(user);
      fetchDocuments(user.id);
    };
    getUser();
  }, [navigate, fetchDocuments]);

  return (
    <div>Documents Content</div>
  );
};

export default Documents;