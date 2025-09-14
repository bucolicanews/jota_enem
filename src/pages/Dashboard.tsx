import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Target, BarChart3, User as UserIcon, BookCopy, KeyRound, MessageSquare, MessageCircle, Newspaper, ShieldCheck, Building2, UserPlus, Loader2 } from 'lucide-react';
import { checkUserPermissions, UserPermissions } from '@/utils/permissionCheck';
import { showError } from '@/utils/toast';

const Dashboard = () => {
  const navigate = useNavigate();
  const [userPermissions, setUserPermissions] = useState<UserPermissions | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUserAndPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      
      const permissions = await checkUserPermissions(user.id);
      setUserPermissions(permissions);
      
      // If user is authenticated but doesn't have access to dashboard (shouldn't happen with current rules, but as a safeguard)
      if (!permissions.canAccessDashboard) {
        showError('Acesso negado ao Dashboard.');
        navigate('/'); // Redirect to home or a public page
        return;
      }
      
      setLoading(false);
    };

    getUserAndPermissions();
  }, [navigate]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Painel JOTA ENEM</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card Notícias */}
        {userPermissions?.canAccessNews && (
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
        )}

        {/* Card Simulados */}
        {userPermissions?.canAccessSimulados && (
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
        )}

        {/* Card Questões */}
        {userPermissions?.canAccessQuestoes && (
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
        )}

        {/* Card Desempenho */}
        {/* Assuming 'Desempenho' is for Pro/Admin/Dev users, similar to Questoes */}
        {(userPermissions?.permissionLevel === 'Pro' || userPermissions?.permissionLevel === 'Admin' || userPermissions?.permissionLevel === 'Dev') && (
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
        )}

        {/* Card Perfil */}
        {userPermissions?.canAccessProfile && (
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
        )}
        
        {/* Card Documentos */}
        {userPermissions?.canAccessDocuments && (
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
        )}

        {/* Card Modelos de IA */}
        {userPermissions?.canAccessLanguageModels && (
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
        )}

        {/* Card Chat */}
        {userPermissions?.canAccessChat && (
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
        )}

        {/* Card Fórum */}
        {userPermissions?.canAccessForum && (
          <Link to="/forum" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Fórum</CardTitle>
                <MessageCircle className="h-5 w-5 text-orange-500" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Participe de discussões e tire suas dúvidas.
                </p>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Card Cadastro de Usuário (apenas para admin/dev) */}
        {userPermissions?.canAccessUserCreate && (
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
        {userPermissions?.canAccessAdminNews && (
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
        {userPermissions?.canAccessAdminProfiles && (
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
        {userPermissions?.canAccessAdminCompanies && (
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

        {/* Card Admin Permissões (apenas para administradores) */}
        {userPermissions?.canAccessAdminPermissoes && (
          <Link to="/admin/permissoes" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Admin Permissões</CardTitle>
                <ShieldCheck className="h-5 w-5 text-blue-600" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Gerenciar níveis de permissão.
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