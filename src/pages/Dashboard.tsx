import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { FileText, Target, BarChart3, User as UserIcon, BookCopy, KeyRound, MessageSquare, MessageCircle, Newspaper, ShieldCheck, Building2, UserPlus } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { checkUserPermissions } from '@/utils/permissionCheck';

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [userPermissions, setUserPermissions] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [debugInfo, setDebugInfo] = useState<string>('');

  useEffect(() => {
    const getUserAndPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setUser(user);
      console.log('👤 [DASHBOARD] Usuário logado:', user.email, 'ID:', user.id);

      // Buscar informações detalhadas do perfil para debug
      const { data: profile } = await supabase
        .from('cliente')
        .select('permissao_id, is_admin, is_dev')
        .eq('id', user.id)
        .single();

      console.log('📋 [DASHBOARD] Perfil do banco:', profile);

      const permissions = await checkUserPermissions(user.id);
      console.log('🔐 [DASHBOARD] Permissões retornadas:', permissions);
      
      // Debug info detalhada
      setDebugInfo(`
        Usuário: ${user.email} | 
        Permissão ID: ${profile?.permissao_id || 'NULL'} | 
        Nível: ${permissions.permissionLevel} | 
        Acesso Pro: ${permissions.canAccessProFeatures} |
        is_admin: ${profile?.is_admin} | 
        is_dev: ${profile?.is_dev}
      `);
      
      setUserPermissions(permissions);
      setLoading(false);
    };

    getUserAndPermissions();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen"><div>Carregando permissões...</div></div>;
  }

  if (!userPermissions) {
    return <div className="flex items-center justify-center min-h-screen"><div>Erro ao carregar permissões</div></div>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Painel JOTA ENEM</h1>
      
      {/* Debug info */}
      <div className="bg-yellow-100 border border-yellow-400 p-3 rounded-md">
        <p className="text-sm text-yellow-800 font-mono whitespace-pre-wrap">
          🔍 DEBUG: {debugInfo}
        </p>
        <p className="text-xs text-yellow-600 mt-2">
          Verifique o console do navegador para logs detalhados
        </p>
      </div>

      <div className="text-sm text-muted-foreground">
        Nível de acesso: <span className="font-semibold capitalize">{userPermissions.permissionLevel.toLowerCase()}</span>
        {userPermissions.canAccessProFeatures && (
          <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">PRO</span>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Cards básicos para todos os usuários */}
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

        {/* Cards PRO - Apenas para Pro, Admin e Dev */}
        {userPermissions.canAccessProFeatures && (
          <>
            <div className="col-span-full">
              <h2 className="text-xl font-semibold mb-4 text-blue-600">Recursos PRO</h2>
            </div>
            
            <Link to="/simulados" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/questoes" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/desempenho" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/documentos" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/language-models" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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
          </>
        )}

        {/* Cards ADMIN */}
        {userPermissions.canAccessAdmin && (
          <>
            <div className="col-span-full">
              <h2 className="text-xl font-semibold mb-4 text-purple-600">Recursos ADMIN</h2>
            </div>
            
            <Link to="/user-create" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-purple-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-base font-semibold">Cadastrar Usuário</CardTitle>
                  <UserPlus className="h-5 w-5 text-green-600" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Cadastrar novo usuário no<dyad-problem-report summary="75 problems">
<problem file="src/pages/Dashboard.tsx" line="47" column="6" code="17008">JSX element 'div' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="61" column="8" code="17008">JSX element 'div' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="207" column="45" code="17014">JSX fragment has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="244" column="14" code="17008">JSX element 'Link' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="245" column="16" code="17008">JSX element 'Card' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="249" column="29" code="1005">'&gt;' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="293" column="2" code="17008">JSX element 'dyad-write' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="297" column="10" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="304" column="1" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="306" column="69" code="17008">JSX element 'UserPermissions' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="306" column="87" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="307" column="3" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="308" column="83" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="311" column="17" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="311" column="48" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="318" column="75" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="320" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="326" column="79" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="328" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="331" column="17" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="331" column="52" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="338" column="80" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="340" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="357" column="22" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="362" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="367" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="368" column="73" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="370" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="371" column="1" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="374" column="52" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="375" column="10" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="382" column="1" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="384" column="61" code="17008">JSX element 'boolean' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="384" column="71" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="385" column="3" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="387" column="1" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="389" column="70" code="17008">JSX element 'boolean' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="389" column="80" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="390" column="3" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="392" column="1" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="394" column="65" code="17008">JSX element 'boolean' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="394" column="75" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="395" column="3" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="397" column="1" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="397" column="3" code="1005">'&lt;/' expected.</problem>
<problem file="src/components/ProtectedRoute.tsx" line="16" column="3" code="2339">Property 'requiredFeature' does not exist on type 'ProtectedRouteProps'.</problem>
<problem file="src/pages/Dashboard.tsx" line="249" column="29" code="2339">Property 'dyad-chat-summary' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="249" column="108" code="2339">Property 'dyad-chat-summary' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="270" column="1" code="2339">Property 'dyad-execute-sql' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="289" column="1" code="2339">Property 'dyad-execute-sql' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="293" column="1" code="2339">Property 'dyad-write' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="297" column="3" code="2304">Cannot find name 'isAdmin'.</problem>
<problem file="src/pages/Dashboard.tsx" line="306" column="69" code="2552">Cannot find name 'UserPermissions'. Did you mean 'userPermissions'?</problem>
<problem file="src/pages/Dashboard.tsx" line="308" column="76" code="2552">Cannot find name 'userId'. Did you mean 'user'?</problem>
<problem file="src/pages/Dashboard.tsx" line="311" column="13" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Dashboard.tsx" line="318" column="62" code="2304">Cannot find name 'profileError'.</problem>
<problem file="src/pages/Dashboard.tsx" line="331" column="13" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Dashboard.tsx" line="338" column="65" code="2304">Cannot find name 'permissaoError'.</problem>
<problem file="src/pages/Dashboard.tsx" line="355" column="7" code="2304">Cannot find name 'isAdmin'.</problem>
<problem file="src/pages/Dashboard.tsx" line="355" column="7" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="355" column="7" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="356" column="7" code="2304">Cannot find name 'isDev'.</problem>
<problem file="src/pages/Dashboard.tsx" line="357" column="7" code="2552">Cannot find name 'permissionLevel'. Did you mean 'Permissions'?</problem>
<problem file="src/pages/Dashboard.tsx" line="368" column="67" code="2304">Cannot find name 'error'.</problem>
<problem file="src/pages/Dashboard.tsx" line="375" column="3" code="2304">Cannot find name 'isAdmin'.</problem>
<problem file="src/pages/Dashboard.tsx" line="384" column="60" code="2339">Property 'boolean' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="389" column="69" code="2339">Property 'boolean' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="394" column="64" code="2339">Property 'boolean' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/App.tsx" line="7" column="8" code="1192">Module '&quot;C:/Users/jotac/dyad-apps/azure-tamarin-pounce/src/pages/Dashboard&quot;' has no default export.</problem>
<problem file="src/App.tsx" line="77" column="29" code="2322">Type '{ children: Element; requiredFeature: string; }' is not assignable to type 'IntrinsicAttributes &amp; ProtectedRouteProps'.
  Property 'requiredFeature' does not exist on type 'IntrinsicAttributes &amp; ProtectedRouteProps'.</problem>
<problem file="src/App.tsx" line="84" column="29" code="2322">Type '{ children: Element; requiredFeature: string; }' is not assignable to type 'IntrinsicAttributes &amp; ProtectedRouteProps'.
  Property 'requiredFeature' does not exist on type 'IntrinsicAttributes &amp; ProtectedRouteProps'.</problem>
<problem file="src/App.tsx" line="93" column="29" code="2322">Type '{ children: Element; requiredFeature: string; }' is not assignable to type 'IntrinsicAttributes &amp; ProtectedRouteProps'.
  Property 'requiredFeature' does not exist on type 'IntrinsicAttributes &amp; ProtectedRouteProps'.</problem>
<problem file="src/App.tsx" line="100" column="29" code="2322">Type '{ children: Element; requiredFeature: string; }' is not assignable to type 'IntrinsicAttributes &amp; ProtectedRouteProps'.
  Property 'requiredFeature' does not exist on type 'IntrinsicAttributes &amp; ProtectedRouteProps'.</problem>
<problem file="src/App.tsx" line="107" column="29" code="2322">Type '{ children: Element; requiredFeature: string; }' is not assignable to type 'IntrinsicAttributes &amp; ProtectedRouteProps'.
  Property 'requiredFeature' does not exist on type 'IntrinsicAttributes &amp; ProtectedRouteProps'.</problem>
<problem file="src/App.tsx" line="114" column="29" code="2322">Type '{ children: Element; requiredFeature: string; }' is not assignable to type 'IntrinsicAttributes &amp; ProtectedRouteProps'.
  Property 'requiredFeature' does not exist on type 'IntrinsicAttributes &amp; ProtectedRouteProps'.</problem>
</dyad-problem-report>Vou corrigir todos os 75 erros TypeScript. O problema principal é que o código do Dashboard.tsx foi corrompido com tags inválidas. Vou restaurar o arquivo corretamente:

<dyad-write path="src/pages/Dashboard.tsx" description="Corrigir Dashboard.tsx - remover tags inválidas e restaurar código">
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { FileText, Target, BarChart3, User as UserIcon, BookCopy, KeyRound, MessageSquare, MessageCircle, Newspaper, ShieldCheck, Building2, UserPlus } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { checkUserPermissions } from '@/utils/permissionCheck';

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [userPermissions, setUserPermissions] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [debugInfo, setDebugInfo] = useState<string>('');

  useEffect(() => {
    const getUserAndPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setUser(user);
      console.log('👤 [DASHBOARD] Usuário logado:', user.email, 'ID:', user.id);

      // Buscar informações detalhadas do perfil para debug
      const { data: profile } = await supabase
        .from('cliente')
        .select('permissao_id, is_admin, is_dev')
        .eq('id', user.id)
        .single();

      console.log('📋 [DASHBOARD] Perfil do banco:', profile);

      const permissions = await checkUserPermissions(user.id);
      console.log('🔐 [DASHBOARD] Permissões retornadas:', permissions);
      
      // Debug info detalhada
      setDebugInfo(`
        Usuário: ${user.email} | 
        Permissão ID: ${profile?.permissao_id || 'NULL'} | 
        Nível: ${permissions.permissionLevel} | 
        Acesso Pro: ${permissions.canAccessProFeatures} |
        is_admin: ${profile?.is_admin} | 
        is_dev: ${profile?.is_dev}
      `);
      
      setUserPermissions(permissions);
      setLoading(false);
    };

    getUserAndPermissions();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen"><div>Carregando permissões...</div></div>;
  }

  if (!userPermissions) {
    return <div className="flex items-center justify-center min-h-screen"><div>Erro ao carregar permissões</div></div>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Painel JOTA ENEM</h1>
      
      {/* Debug info */}
      <div className="bg-yellow-100 border border-yellow-400 p-3 rounded-md">
        <p className="text-sm text-yellow-800 font-mono whitespace-pre-wrap">
          🔍 DEBUG: {debugInfo}
        </p>
        <p className="text-xs text-yellow-600 mt-2">
          Verifique o console do navegador para logs detalhados
        </p>
      </div>

      <div className="text-sm text-muted-foreground">
        Nível de acesso: <span className="font-semibold capitalize">{userPermissions.permissionLevel.toLowerCase()}</span>
        {userPermissions.canAccessProFeatures && (
          <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">PRO</span>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Cards básicos para todos os usuários */}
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

        {/* Cards PRO - Apenas para Pro, Admin e Dev */}
        {userPermissions.canAccessProFeatures && (
          <>
            <div className="col-span-full">
              <h2 className="text-xl font-semibold mb-4 text-blue-600">Recursos PRO</h2>
            </div>
            
            <Link to="/simulados" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/questoes" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/desempenho" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/documentos" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/language-models" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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
          </>
        )}

        {/* Cards ADMIN - Apenas para Admin e Dev */}
        {userPermissions.canAccessAdmin && (
          <>
            <div className="col-span-full">
              <h2 className="text-xl font-semibold mb-4 text-purple-600">Recursos ADMIN</h2>
            </div>
            
            <Link to="/user-create" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-purple-200">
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

            <Link to="/admin/news" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-purple-200">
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

            <Link to="/admin/profiles" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-purple-200">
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

            <Link to="/admin/companies" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-purple-200">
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
          </>
        )}

        {/* Cards DEV - Apenas para Dev */}
        {userPermissions.permissionLevel === 'Dev' && (
          <>
            <div className="col-span-full">
              <h2 className="text-xl font-semibold mb-4 text-blue-800">Recursos DEV</h2>
            </div>
            
            <Link to="/admin/permissoes" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-base font-semibold">Admin Permissões</CardTitle>
                  <ShieldCheck className="h-5 w-5 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Gerenciar níveis de permissão do sistema.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;