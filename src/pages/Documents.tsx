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
import { requirePermission } from '@/utils/permissionCheck'; // Updated import

interface Document {
  id: string;
  user_id: string;
  file_name: string;
  file_path: string;
  file_type: string | null;
  file_size: number | null;
  created_at: string;
}

const Documents = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [hasAccess, setHasAccess] = useState(false); // New state for access control

  useEffect(() => {
    const getUserAndCheckPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUser(user);

      const canAccess = await requirePermission(user.id, 'canAccessDocuments');
      if (!canAccess) {
        showError('Acesso negado. Você não tem permissão para acessar esta página.');
        navigate('/dashboard');
        return;
      }
      setHasAccess(true);
      fetchDocuments(user.id);
    };
    getUserAndCheckPermissions();
  }, [navigate]);

  const fetchDocuments = useCallback(async (userId: string) => {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      showError('Erro ao carregar documentos.');
      console.error('Error fetching documents:', error);
    } else {
      setDocuments(data as Document[]);
    }
    setLoading(false);
  }, []);

  const handleFileUpload = async (file: File) => {
    if (!user) return;
    if (file.size > 50 * 1024 * 1024) {
      showError("O arquivo é muito grande. O limite é 50MB.");
      return;
    }

    setUploading(true);
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}.${fileExt}`;
    const filePath = `${user.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('documents')
      .upload(filePath, file);

    if (uploadError) {
      showError('Falha no upload do arquivo.');
      console.error('Upload error:', uploadError);
      setUploading(false);
      return;
    }

    const { error: insertError } = await supabase
      .from('documents')
      .insert({
        user_id: user.id,
        file_name: file.name,
        file_path: filePath,
        file_type: file.type,
        file_size: file.size,
      });

    if (insertError) {
      showError('Erro ao salvar informações do arquivo.');
      console.error('Insert error:', insertError);
      await supabase.storage.from('documents').remove([filePath]);
    } else {
      showSuccess('Arquivo enviado com sucesso!');
      fetchDocuments(user.id);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    }
    setUploading(false);
  };

  const handleDownload = async (doc: Document) => {
    try {
      const { data, error } = await supabase.storage
        .from('documents')
        .download(doc.file_path);

      if (error) {
        throw error;
      }

      if (data) {
        const url = URL.createObjectURL(data);
        const a = document.createElement('a');
        a.href = url;
        a.download = doc.file_name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showSuccess('Download iniciado!');
      }
    } catch (error) {
      showError('Erro ao baixar o arquivo.');
      console.error('Download error:', error);
    }
  };

  const handleDelete = async (doc: Document) => {
    if (!user) return;

    const { error: storageError } = await supabase.storage
      .from('documents')
      .remove([doc.file_path]);

    if (storageError) {
      showError('Erro ao deletar o arquivo do armazenamento.');
      console.error('Storage delete error:', storageError);
      return;
    }

    const { error: dbError } = await supabase
      .from('documents')
      .delete()
      .eq('id', doc.id);

    if (dbError) {
      showError('Erro ao deletar o registro do arquivo.');
      console.error('DB delete error:', dbError);
    } else {
      showSuccess('Arquivo deletado com sucesso!');
      setDocuments(documents.filter(d => d.id !== doc.id));
    }
  };

  if (!hasAccess) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Meus Documentos</CardTitle>
          <CardDescription>Envie e gerencie seus materiais de estudo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <Input
                type="file"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFileUpload(file);
                }}
                disabled={uploading}
                className="flex-1"
              />
              {uploading && <Loader2 className="h-5 w-5 animate-spin" />}
            </div>
            {uploadSuccess && (
              <div className="text-sm text-green-600">Upload realizado com sucesso!</div>
            )}
          </div>
        </CardContent>
      </Card>

      {loading ? (
        <div className="flex justify-center items-center py-8">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <div className="grid gap-4">
          {documents.map((doc) => (
            <Card key={doc.id}>
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-medium">{doc.file_name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {doc.file_type} • {doc.file_size ? Math.round(doc.file_size / 1024) : 0}KB
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleDownload(doc)}>
                    <Download className="h-4 w-4 mr-2" />
                    Baixar
                  </Button>
                  <Button variant="destructive" size="sm" onClick={() => handleDelete(doc)}>
                    <Trash2 className="h-4 w-4 mr-2" />
                    Excluir
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Documents;