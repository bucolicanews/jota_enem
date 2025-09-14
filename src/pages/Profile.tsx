import { useEffect, useState, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useNavigate } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { Pencil, Trash2, Loader2, Shield } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { getPermissionStyle } from '@/utils/permissionStyles';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [permissaoNome, setPermissaoNome] = useState<string>('Carregando...');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return '..';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUser(user);

      try {
        // Buscar o perfil do usuário
        const { data: profile, error: profileError } = await supabase
          .from('aluno')
          .select('nome, apelido, avatar_url, permissao_id')
          .eq('id', user.id)
          .single();

        if (profileError) {
          console.error('Erro ao carregar perfil:', profileError);
          showError('Não foi possível carregar seu perfil.');
          setPermissaoNome('Usuário');
          return;
        }

        if (profile) {
          setNome(profile.nome || '');
          setApelido(profile.apelido || '');
          setAvatarUrl(profile.avatar_url || '');

          // Buscar o nome da permissão CORVou continuar corrigindo o arquivo Profile.tsx:

<dyad-write path="src/pages/Profile.tsx" description="Completando a correção do Profile.tsx">
import { useEffect, useState, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useNavigate } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { Pencil, Trash2, Loader2, Shield } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { getPermissionStyle } from '@/utils/permissionStyles';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [permissaoNome, setPermissaoNome] = useState<string>('Carregando...');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return '..';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUser(user);

      try {
        // Buscar o perfil do usuário
        const { data: profile, error: profileError } = await supabase
          .from('aluno')
          .select('nome, apelido, avatar_url, permissao_id')
          .eq('id', user.id)
          .single();

        if (profileError) {
          console.error('Erro ao carregar perfil:', profileError);
          showError('Não foi possível carregar seu perfil.');
          setPermissaoNome('Usuário');
          return;
        }

        if (profile) {
          setNome(profile.nome || '');
          setApelido(profile.apelido || '');
          setAvatarUrl(profile.avatar_url || '');

          // Buscar o nome da permissão CORRETAMENTE
          if (profile.permissao_id) {
            const { data: permissao, error: permissaoError } = await supabase
              .from('permissoes')
              .select('nome')
              .eq('id', profile.permissao_id)
              .single();

            console.log('DEBUG - Permissão buscada:', {
              permissao_id: profile.permissao_id,
              permissao_encontrada: permissao,
              error: permissaoError
            });

            if (!permissaoError && permissao) {
              setPermissaoNome(permissao.nome);
              console.log('DEBUG - Permissão definida:', permissao.nome);
            } else {
              console.error('Erro ao carregar permissão:', permissaoError);
              setPermissaoNome('Usuário');
            }
          } else {
            setPermissaoNome('Usuário');
          }
        }
      } catch (error) {
        console.error('Erro no fetch do perfil:', error);
        setPermissaoNome('Usuário');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const { error } = await supabase
      .from('aluno')
      .update({ nome, apelido })
      .eq('id', user.id);

    if (error) {
      showError('Erro ao atualizar o perfil.');
      console.error('Error updating profile:', error);
    } else {
      showSuccess('Perfil atualizado com sucesso!');
    }
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0 || !user) {
        return;
    }

    const file = event.target.files[0];
    if (file.size > 5 * 1024 * 1024) {
        showError("A imagem é muito grande. O limite é 5MB.");
        return;
    }
    const fileExt = file.name.split('.').pop();
    const filePath = `${user.id}/${Date.now()}.${fileExt}`;

    setUploading(true);

    if (avatarUrl) {
        const oldFilePath = avatarUrl.split('/avatars/')[1];
        if (oldFilePath) await supabase.storage.from('avatars').remove([oldFilePath]);
    }

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file);

    if (uploadError) {
      showError('Falha no upload da imagem.');
      setUploading(false);
      return;
    }

    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    const publicUrl = data.publicUrl;

    const { error: updateError } = await supabase
      .from('aluno')
      .update({ avatar_url: publicUrl })
      .eq('id', user.id);

    if (updateError) {
      showError('Erro ao salvar a nova foto.');
      await supabase.storage.from('avatars').remove([filePath]);
    } else {
      setAvatarUrl(publicUrl);
      showSuccess('Foto de perfil atualizada!');
    }
    setUploading(false);
  };

  const handleDeleteAvatar = async () => {
    if (!user || !avatarUrl) return;

    const filePath = avatarUrl.split('/avatars/')[1];
    if (!filePath) {
        showError('Não foi possível identificar o arquivo a ser deletado.');
        return;
    }

    const { error: removeError } = await supabase.storage.from('avatars').remove([filePath]);
    if (removeError) {
        showError('Erro ao deletar a foto.');
        return;
    }

    const { error: updateError } = await supabase.from('aluno').update({ avatar_url: null }).eq('id', user.id);
    if (updateError) {
        showError('Erro ao remover a foto do perfil.');
    } else {
        setAvatarUrl('');
        showSuccess('Foto de perfil removida.');
    }
  };

  const permissionStyle = getPermissionStyle(permissaoNome);

  if (loading) {
    return <div>Carregando perfil...</div>;
  }

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Meu Perfil</CardTitle>
          <CardDescription>Atualize suas informações pessoais e de chat.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 flex flex-col items-center mb-6">
            <Label>Foto de Perfil</Label>
            <div className="relative group">
              <Avatar className="h-24 w-24 border-2 border-gray-200">
                <AvatarImage src={avatarUrl} alt="Foto de perfil" />
                <AvatarFallback>{getInitials(apelido || nome)}</AvatarFallback>
              </Avatar>
              {uploading && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-full">
                  <Loader2 className="h-8 w-8 text-white animate-spin" />
                </div>
              )}
              {!uploading && (
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 flex items-center justify-center gap-2 rounded-full transition-opacity duration-300">
                  <Button type="button" variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 rounded-full" onClick={() => fileInputRef.current?.click()}>
                    <Pencil className="h-5 w-5 text-white" />
                  </Button>
                  {avatarUrl && (
                    <Button type="button" variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 rounded-full" onClick={handleDeleteAvatar}>
                      <Trash2 className="h-5 w-5 text-red-500" />
                    </Button>
                  )}
                </div>
              )}
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/png, image/jpeg" onChange={handleAvatarUpload} disabled={uploading} />
          </div>

          {/* Exibir permissão do usuário com cores elegantes */}
          <div className={`mb-6 p-3 rounded-lg flex items-center gap-2 border ${permissionStyle.bgColor} ${permissionStyle.borderColor}`}>
            <Shield className={`h-5 w-5 ${permissionStyle.iconColor}`} />
            <div>
              <p className={`text-sm font-medium ${permissionStyle.color}`}>Nível de Permissão</p>
              <p className={`text-sm font-semibold ${permissionStyle.color}`}>
                {permissaoNome.toLowerCase()}
              </p>
            </div>
          </div>

          <form onSubmit={handleUpdateProfile} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={user?.email || ''} disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nome">Nome Completo</Label>
              <Input id="nome" type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome completo" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apelido">Apelido (para o chat)</Label>
              <Input id="apelido" type="text" value={apelido} onChange={(e) => setApelido(e.target.value)} placeholder="Como você quer ser chamado no chat" />
            </div>
            <Button type="submit" className="w-full">
              Salvar Alterações
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;