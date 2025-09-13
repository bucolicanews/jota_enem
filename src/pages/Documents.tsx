import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useNavigate, Link } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { ArrowLeft, UploadCloud, File, Trash2, Loader2, CheckCircle2, Download } from 'lucide-react';
import type { User } from '@supabase/supabase-js';

interface Document {
  id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  created_at: string;
  file_path: string;
}

const Documents = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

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

  useEffect(() => {
    const getUserAndDocuments = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
      } else {
        setUser(user);
        fetchDocuments(user.id);
      }
    };
    getUserAndDocuments();
  }, [navigate, fetchDocuments]);

  const handleFileUpload = async (file: File) => {
    if (!user) return;
    if (file.size > 50 * 1024 * 1024) { // 50MB limit
        showError("O arquivo é muito grande. O limite é 50MB.");
        return;
    }

    setUploading(true);
    setUploadSuccess(false);
    const filePath = `${user.id}/${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from('documents')
      .upload(filePath, file);

    if (uploadError) {
      showError('Falha no upload do arquivo.');
      console.error('Upload error:', uploadError);
      setUploading(false);
      return;
    }

    const { error: insertError } = await supabase.from('documents').insert({
      user_id: user.id,
      file_name: file.name,
      file_path: filePath,
      file_type: file.type,
      file_size: file.size,
    });
    
    setUploading(false);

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
        const url = window.URL.createObjectURL(data);
        const a = document.createElement('a');
        a.href = url;
        a.download = doc.file_name;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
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

  const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const onDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const onDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const formatBytes = (bytes: number, decimals = 2) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  };

  const getDropzoneClassName = () => {
    if (uploading) return 'border-yellow-500 bg-yellow-50 animate-pulse';
    if (uploadSuccess) return 'border-green-500 bg-green-50';
    if (isDragging) return 'border-blue-500 bg-blue-50';
    return 'border-gray-300 hover:border-gray-400';
  };

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Meus Documentos</h1>
        <Link to="/dashboard" className="text-sm text-blue-600 hover:underline flex items-center justify-center gap-2">
          <ArrowLeft size={16} />
          Voltar para o Painel
        </Link>
      </header>

      <main className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Enviar Novo Documento</CardTitle>
            <CardDescription>Arraste um arquivo ou clique para selecionar. Limite de 50MB.</CardDescription>
          </CardHeader>
          <CardContent>
            <div
              onDragEnter={onDragEnter}
              onDragLeave={onDragLeave}
              onDragOver={onDragOver}
              onDrop={onDrop}
              className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${getDropzoneClassName()}`}
              onClick={() => !uploading && document.getElementById('file-upload-input')?.click()}
            >
              <input
                type="file"
                id="file-upload-input"
                className="hidden"
                onChange={(e) => e.target.files && e.target.files.length > 0 && handleFileUpload(e.target.files[0])}
                disabled={uploading}
              />
              {uploading ? (
                <>
                  <Loader2 className="mx-auto h-12 w-12 text-yellow-500 animate-spin" />
                  <p className="mt-2 text-sm text-yellow-600">Enviando...</p>
                </>
              ) : uploadSuccess ? (
                <>
                  <CheckCircle2 className="mx-auto h-12 w-12 text-green-500" />
                  <p className="mt-2 text-sm text-green-600">Arquivo enviado com sucesso!</p>
                </>
              ) : (
                <>
                  <UploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-600">
                    Arraste e solte um arquivo aqui, ou clique para selecionar
                  </p>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Documentos Enviados</CardTitle>
          </CardHeader>
          <CardContent>
            {documents.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome do Arquivo</TableHead>
                    <TableHead>Tamanho</TableHead>
                    <TableHead>Data de Envio</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documents.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        <File className="h-4 w-4 text-gray-500" />
                        {doc.file_name}
                      </TableCell>
                      <TableCell>{formatBytes(doc.file_size)}</TableCell>
                      <TableCell>{new Date(doc.created_at).toLocaleDateString('pt-BR')}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleDownload(doc)}>
                          <Download className="h-4 w-4 text-blue-500" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(doc)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-center text-gray-500 py-8">Nenhum documento encontrado.</p>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Documents;