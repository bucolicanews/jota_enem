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
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/update-password" element={<UpdatePassword />} />
        
        {/* Rotas protegidas - Free */}
        <Route path="/dashboard" element={
          <MainLayout title="Dashboard">
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          </MainLayout>
        } />
        <Route path="/perfil" element={
          <MainLayout title="Meu Perfil">
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          </MainLayout>
        } />
        <Route path="/noticias" element={
          <MainLayout title="Notícias e Vídeos">
            <ProtectedRoute>
              <News />
            </ProtectedRoute>
          </MainLayout>
        } />
        <Route path="/forum" element={
          <MainLayout title="Fórum" useContainer={false}>
            <ProtectedRoute>
              <Forum />
            </ProtectedRoute>
          </MainLayout>
        } />
        <Route path="/forum/:topicId" element={
          <MainLayout title="Fórum" useContainer={false}>
            <ProtectedRoute>
              <Forum />
            </ProtectedRoute>
          </MainLayout>
        } />
        <Route path="/chat" element={
          <MainLayout title="Chat da Turma" useContainer={false}>
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          </MainLayout>
        } />

        {/* Rotas protegidas - Pro */}
        <Route path="/documentos" element={
          <MainLayout title="Meus Documentos">
            <ProtectedRoute requiredFeature="pro">
              <Documents />
            </ProtectedRoute>
          </MainLayout>
        } />
        <Route path="/language-models" element={
          <MainLayout title="Modelos de IA">
            <ProtectedRoute requiredFeature="pro">
              <LanguageModels />
            </ProtectedRoute>
          </MainLayout>
        } />

        {/* Rotas protegidas - Admin */}
        <Route path="/user-create" element={
          <MainLayout title="Cadastrar Usuário">
            <ProtectedRoute requiredFeature="users">
              <UserCreate />
            </ProtectedRoute>
          </MainLayout>
        } />
        <Route path="/admin/news" element={
          <MainLayout title="Admin - Notícias">
            <ProtectedRoute requiredFeature="content">
              <AdminNews />
            </ProtectedRoute>
          </MainLayout>
        } />
        <Route path="/admin/profiles" element={
          <MainLayout title="Admin - Perfis">
            <ProtectedRoute requiredFeature="users">
              <AdminProfiles />
            </ProtectedRoute>
          </MainLayout>
        } />
        <Route path="/admin/companies" element={
          <MainLayout title="Admin - Empresas">
            <ProtectedRoute requiredFeature="admin">
              <AdminCompanies />
            </ProtectedRoute>
          </MainLayout>
        } />

        {/* Rotas protegidas - Dev */}
        <Route path="/admin/permissoes" element={
          <MainLayout title="Admin - Permissões">
            <ProtectedRoute requiredPermission="Dev">
              <AdminPermissoes />
            </ProtectedRoute>
          </MainLayout>
        } />

        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;