import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { MainLayout } from '@/components/MainLayout';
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
        <Route path="/dashboard" element={<MainLayout title="Dashboard"><Dashboard /></MainLayout>} />
        <Route path="/perfil" element={<MainLayout title="Meu Perfil"><Profile /></MainLayout>} />
        <Route path="/documentos" element={<MainLayout title="Meus Documentos"><Documents /></MainLayout>} />
        <Route path="/language-models" element={<MainLayout title="Modelos de IA"><LanguageModels /></MainLayout>} />
        <Route path="/chat" element={<MainLayout title="Chat da Turma" useContainer={false}><Chat /></MainLayout>} />
        <Route path="/forum" element={<MainLayout title="Fórum" useContainer={false}><Forum /></MainLayout>} />
        <Route path="/forum/:topicId" element={<MainLayout title="Fórum" useContainer={false}><Forum /></MainLayout>} />
        <Route path="/noticias" element={<MainLayout title="Notícias e Vídeos"><News /></MainLayout>} />
        <Route path="/admin/news" element={<MainLayout title="Admin - Notícias"><AdminNews /></MainLayout>} />
        <Route path="/admin/profiles" element={<MainLayout title="Admin - Perfis"><AdminProfiles /></MainLayout>} />
        <Route path="/admin/companies" element={<MainLayout title="Admin - Empresas"><AdminCompanies /></MainLayout>} />
        <Route path="/admin/permissoes" element={<MainLayout title="Admin - Permissões"><AdminPermissoes /></MainLayout>} />
        <Route path="/user-create" element={<MainLayout title="Cadastrar Usuário"><UserCreate /></MainLayout>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

export default App;