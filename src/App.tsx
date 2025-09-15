import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { MainLayout } from '@/components/MainLayout';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import Documents from './pages/Documents';
import LanguageModels from './pages/LanguageModels';
import Chat from './pages/Chat';
import Forum from './pages/Forum';
import News from './pages/News';
import AdminNews from './pages/AdminNews';
import AdminProfiles from './pages/AdminProfiles';
import AdminCompanies from './pages/AdminCompanies';
import AdminPermissoes from './pages/AdminPermissoes';
import UserCreate from './pages/UserCreate';
import UpdatePassword from './pages/UpdatePassword';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Routes>
        {/* ======================================= */}
        {/* === Rotas de Acesso Público e Comum === */}
        {/* ======================================= */}
        {/* Rota inicial da aplicação */}
        <Route path="/" element={<Home />} />
        {/* Rota para o formulário de login */}
        <Route path="/login" element={<Login />} />
        {/* Rota para redefinição de senha, acessível via link do e-mail */}
        <Route path="/reset-password" element={<UpdatePassword />} />
        
        {/* ======================================== */}
        {/* === Rotas Protegidas (Nível Free) === */}
        {/* === Acessíveis para todos os usuários logados */}
        {/* ======================================== */}
        {/* Rota para o painel principal do usuário */}
        <Route path="/dashboard" element={
          <MainLayout title="Dashboard">
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          </MainLayout>
        } />
        {/* Rota para as configurações de perfil do usuário */}
        <Route path="/perfil" element={
          <MainLayout title="Meu Perfil">
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          </MainLayout>
        } />
        {/* Rota para a seção de notícias e vídeos */}
        <Route path="/noticias" element={
          <MainLayout title="Notícias e Vídeos">
            <ProtectedRoute>
              <News />
            </ProtectedRoute>
          </MainLayout>
        } />
        {/* Rota para o fórum principal */}
        <Route path="/forum" element={
          <MainLayout title="Fórum" useContainer={false}>
            <ProtectedRoute>
              <Forum />
            </ProtectedRoute>
          </MainLayout>
        } />
        {/* Rota para tópicos específicos do fórum */}
        <Route path="/forum/:topicId" element={
          <MainLayout title="Fórum" useContainer={false}>
            <ProtectedRoute>
              <Forum />
            </ProtectedRoute>
          </MainLayout>
        } />
        {/* Rota para o chat da turma */}
        <Route path="/chat" element={
          <MainLayout title="Chat da Turma" useContainer={false}>
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          </MainLayout>
        } />

        {/* ===================================== */}
        {/* === Rotas Protegidas (Nível Pro) === */}
        {/* === Acessíveis para Pro, Admin e Dev */}
        {/* ===================================== */}
        {/* Rota para a gestão de documentos */}
        <Route path="/documentos" element={
          <MainLayout title="Meus Documentos">
            <ProtectedRoute requiredPermission="Pro">
              <Documents />
            </ProtectedRoute>
          </MainLayout>
        } />
        {/* Rota para a gestão de modelos de IA e chaves de API */}
        <Route path="/language-models" element={
          <MainLayout title="Modelos de IA">
            <ProtectedRoute requiredPermission="Pro">
              <LanguageModels />
            </ProtectedRoute>
          </MainLayout>
        } />
        
        {/* ======================================= */}
        {/* === Rotas Protegidas (Nível Admin) === */}
        {/* === Acessíveis para Admin e Dev */}
        {/* ======================================= */}
        {/* Rota para criar novos usuários */}
        <Route path="/user-create" element={
          <MainLayout title="Cadastrar Usuário">
            <ProtectedRoute requiredPermission="Admin">
              <UserCreate />
            </ProtectedRoute>
          </MainLayout>
        } />
        {/* Rota para a gestão de notícias pelo admin */}
        <Route path="/admin/news" element={
          <MainLayout title="Admin - Notícias">
            <ProtectedRoute requiredPermission="Admin">
              <AdminNews />
            </ProtectedRoute>
          </MainLayout>
        } />
        {/* Rota para a gestão de perfis de usuários */}
        <Route path="/admin/profiles" element={
          <MainLayout title="Admin - Perfis">
            <ProtectedRoute requiredPermission="Admin">
              <AdminProfiles />
            </ProtectedRoute>
          </MainLayout>
        } />

        {/* ==================================== */}
        {/* === Rotas Protegidas (Nível Dev) === */}
        {/* === Acessíveis apenas para Dev */}
        {/* ==================================== */}
        {/* Rota para a gestão de empresas */}
        <Route path="/admin/companies" element={
          <MainLayout title="Admin - Empresas">
            <ProtectedRoute requiredPermission="Dev">
              <AdminCompanies />
            </ProtectedRoute>
          </MainLayout>
        } />
        {/* Rota para a gestão de permissões */}
        <Route path="/admin/permissoes" element={
          <MainLayout title="Admin - Permissões">
            <ProtectedRoute requiredPermission="Dev">
              <AdminPermissoes />
            </ProtectedRoute>
          </MainLayout>
        } />

        {/* ======================================== */}
        {/* === Rota de Erro (página 404) === */}
        {/* ======================================== */}
        {/* Rota genérica para qualquer URL não encontrada */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;