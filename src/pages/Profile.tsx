import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate, Link } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { ArrowLeft } from 'lucide-react';
import type { User } from '@supabase/supabase-js';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUser(user);

      const { data: profile, error } = await supabase
        .from('cliente')
        .select('nome, apelido, avatar_url')
        .eq('id', user.id)
        .single();

      if (error) {
        showError('Não foi possível carregar seu perfil.');
        console.error('Error fetching profile:', error);
      } else if (profile) {
        setNome(profile.nome || '');
        setApelido(profile.apelido || '');
        setAvatarUrl(profile.avatar_url || '');
      }
      setLoading(false);
    };

    fetchProfile();
  }, [navigate]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const { error } = await supabase
      .from('cliente')
      .update({ nome, apelido, avatar_url: avatarUrl })
      .eq('id', user.id);

    if (error) {
      showError('Erro ao atualizar o perfil.');
      console.error('Error updating profile:', error);
    } else {
      showSuccess('Perfil atualizado com sucesso!');
    }
  };

  if (loading) {
    return <div>Carregando perfil...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Meu Perfil</CardTitle>
          <CardDescription>Atualize suas informações pessoais e de chat.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUpdateProfile} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={user?.email || ''} disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nome">Nome Completo</Label>
              <Input
                id="nome"
                type="text"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                placeholder="Seu nome completo"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apelido">Apelido (para o chat)</Label>
              <Input
                id="apelido"
                type="text"
                value={apelido}
                onChange={(e) => setApelido(e.target.value)}
                placeholder="Como você quer ser chamado no chat"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="avatar">URL da Foto de Perfil</Label>
              <Input
                id="avatar"
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://exemplo.com/sua-foto.png"
              />
            </div>
            <Button type="submit" className="w-full">
              Salvar Alterações
            </Button>
          </form>
          <div className="mt-6 text-center">
            <Link to="/dashboard" className="text-sm text-blue-600 hover:underline flex items-center justify-center gap-2">
              <ArrowLeft size={16} />
              Voltar para o Painel
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;