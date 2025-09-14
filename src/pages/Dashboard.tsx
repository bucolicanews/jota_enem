import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { FileText, Target, BarChart3, User as UserIcon, BookCopy, KeyRound, MessageSquare, MessageCircle, Newspaper, ShieldCheck, Building2, UserPlus } from 'lucide-react';
import type { User } from '@supabase/supabase-js';

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDev, setIsDev] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUserAndPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setUser(user);

      const { data: profile, error } = await supabase
        .from('aluno')
        .select('is_admin, is_dev')
        .eq('id', user.id)
        .single();

      if (!error && profile) {
        setIsAdmin(profile.is_admin || false);
        setIsDev(profile.is_dev || false);
      }
      
      setLoading(false);
    };

    getUserAndPermissions();
  }, []);

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Painel JOTA ENEM</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card Notícias */}
        <Link to="/noticias" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Notícias e Vídeos</CardTitle>
              <Newspaper className="h-5 w-5 text-teal-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Fique por dentro das últimas novidades do ENEM.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Simulados */}
        <Link to="/simulados" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Simulados</CardTitle>
              <FileText className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Teste seus conhecimentos com provas completas.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Questões */}
        <Link to="/questoes" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Questões</CardTitle>
              <Target className="h-5Vejo que o arquivo Dashboard.tsx também está incompleto. Vou corrigir completamente:

<dyad-write path="src/pages/Dashboard.tsx" description="Corrigindo completamente Dashboard.tsx">
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { FileText, Target, BarChart3, User as UserIcon, BookCopy, KeyRound, MessageSquare, MessageCircle, Newspaper, ShieldCheck, Building2, UserPlus } from 'lucide-react';
import type { User } from '@supabase/supabase-js';

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDev, setIsDev] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUserAndPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setUser(user);

      const { data: profile, error } = await supabase
        .from('aluno')
        .select('is_admin, is_dev')
        .eq('id', user.id)
        .single();

      if (!error && profile) {
        setIsAdmin(profile.is_admin || false);
        setIsDev(profile.is_dev || false);
      }
      
      setLoading(false);
    };

    getUserAndPermissions();
  }, []);

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Painel JOTA ENEM</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card Notícias */}
        <Link to="/noticias" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Notícias e Vídeos</CardTitle>
              <Newspaper className="h-5 w-5 text-teal-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Fique por dentro das últimas novidades do ENEM.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Simulados */}
        <Link to="/simulados" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Simulados</CardTitle>
              <FileText className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Teste seus conhecimentos com provas completas.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Questões */}
        <Link to="/questoes" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Questões</CardTitle>
              <Target className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Pratique com exercícios de matérias específicas.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Desempenho */}
        <Link to="/desempenho" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Desempenho</CardTitle>
              <BarChart3 className="h-5 w-5 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Acompanhe seu progresso e evolução nos estudos.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Perfil */}
        <Link to="/perfil" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Meu Perfil</CardTitle>
              <UserIcon className="h-5 w-5 text-purple-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Gerencie suas informações e configurações.
              </p>
            </CardContent>
          </Card>
        </Link>
        
        {/* Card Documentos */}
        <Link to="/documentos" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Documentos</CardTitle>
              <BookCopy className="h-5 w-5 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Envie e gerencie seus materiais de estudo.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Modelos de IA */}
        <Link to="/language-models" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Modelos de IA</CardTitle>
              <KeyRound className="h-5 w-5 text-red-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Gerencie suas chaves de API para IAs.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Chat */}
        <Link to="/chat" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Chat da Turma</CardTitle>
              <MessageSquare className="h-5 w-5 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Converse com outros alunos e tire dúvidas.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Fórum */}
        <Link to="/forum" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Fórum</CardTitle>
              <MessageCircle className="h-5 w-5 text-orange-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Participe de discussions e tire suas dúvidas.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Cadastro de Usuário (apenas para admin/dev) */}
        {(isAdmin || isDev) && (
          <Link to="/user-create" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Cadastrar Usuário</CardTitle>
                <UserPlus className="h-5 w-5 text-green-600" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Cadastrar novo usuário no sistema
                </p>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Card Admin Notícias (apenas para administradores) */}
        {isAdmin && (
          <Link to="/admin/news" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Admin Notícias</CardTitle>
                <ShieldCheck className="h-5 w-5 text-red-600" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Gerenciar notícias e vídeos do ENEM.
                </p>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Card Admin Perfis (apenas para administradores) */}
        {isAdmin && (
          <Link to="/admin/profiles" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Admin Perfis</CardTitle>
                <UserIcon className="h-5 w-5 text-purple-600" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Gerenciar perfis e permissões de usuários.
                </p>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Card Admin Empresas (apenas para administradores) */}
        {isAdmin && (
          <Link to="/admin/companies" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Admin Empresas</CardTitle>
                <Building2 className="h-5 w-5 text-orange-600" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Gerenciar empresas e seus dados.
                </p>
              </CardContent>
            </Card>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Dashboard;