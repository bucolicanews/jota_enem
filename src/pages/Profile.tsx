import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, Upload, Save } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { getPermissionStyle } from '@/utils/permissionStyles';

const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [permissaoNome, setPermissaoNome] = useState('Free');

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setUser(user);

      const { data: profile, error } = await supabase
        .from('cliente')
        .select('nome, apelido, avatar_url, permissao_id')
        .eq('id', user.id)
        .single();

      if (error) {
        console.error('Error fetching profile:', error);
        setLoading(false);
        return;
      }

      setNome(profile?.nome || '');
      setApelido(profile?.apelido || '');
      setAvatarUrl(profile?.avatar_url || '');

      // Buscar nome da permissão
      if (profile?.permissao_id) {
        const { data: permissaoData } = await supabase
          .from('permissoes')
          .select('nome')
          .eq('id', profile.permissao_id)
          .single();
        
        if (permissaoData) {
          setPermissaoNome(permissaoData.nome);
        }
      }

      setLoading(false);
    };

    fetchProfile();
  }, []);

  const permissionStyle = getPermissionStyle(permissaoNome);

  const handleSave = async () => {
    if (!user) return;
    
    setSaving(true);
    const { error } = await supabase
      .from('cliente')
      .update({ nome, apelido, avatar_url: avatarUrl })
      .eq('id', user.id);

    if (error) {
      showError('Erro ao salvar perfil.');
    } else {
      showSuccess('Perfil atualizado com sucesso!');
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Meu Perfil</CardTitle>
          <CardDescription>Gerencie suas informações pessoais</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20">
              <AvatarImage src={avatarUrl} />
              <AvatarFallback>{nome.charAt(0)}{apelido.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className={`px-3 py-1 rounded-full text-xs font-medium border inline-flex items-center gap-1 ${permissionStyle.bgColor} ${permissionStyle.borderColor} ${permissionStyle.color}`}>
                <span className="capitalize">{permissaoNome.toLowerCase()}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome Completo</Label>
              <Input
                id="nome"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome completo"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="apelido">Apelido</Label>
              <Input
                id="apelido"
                value={apelido}
                onChange={(e) => setApelido(e.target.value)}
                placeholder="Como quer ser chamado"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="avatar">URL do Avatar</Label>
              <Input
                id="avatar"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://exemplo.com/avatar.jpg"
              />
            </div>
          </div>

          <Button onClick={handleSave} disabled={saving}>
            {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            <Save className="mr-2 h-4 w-4" />
            Salvar Alterações
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;