import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Documents from "./pages/Documents";
import LanguageModels from "./pages/LanguageModels";
import Chat from "./pages/Chat";
import UpdatePassword from "./pages/UpdatePassword";
import Forum from "./pages/Forum";
import News from "./pages/News";
import AdminNews from "./pages/AdminNews";
import AdminProfiles from "./pages/AdminProfiles";
import AdminCompanies from "./pages/AdminCompanies";
import UserManagement from "./pages/UserManagement";
import UserCreate from "./pages/UserCreate";
import { useEffect, useState } from "react";
import { supabase } from "./integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";
import { MainLayout } from "./components/MainLayout";
import { UserNav } from "./components/UserNav";

const queryClient = new QueryClient();

const AppContent = () => {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setSession(session);
      setLoading(false);
    };

    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        navigate('/update-password');
      }
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={!session ? <Login /> : <Navigate to="/dashboard" />} />
      <Route path="/update-password" element={<UpdatePassword />} />
      <Route 
        path="/dashboard" 
        element={session ? <MainLayout title="Painel JOTA ENEM" showBackButton={false} actions={<UserNav />}><Dashboard /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/perfil" 
        element={session ? <MainLayout title="Meu Perfil"><Profile /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/documentos" 
        element={session ? <MainLayout title="Meus Documentos"><Documents /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/language-models" 
        element={session ? <MainLayout title="Modelos de IA"><LanguageModels /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/chat" 
        element={session ? <MainLayout title="Chat da Turma" useContainer={false}><Chat /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/forum" 
        element={session ? <MainLayout title="Fórum da Turma" useContainer={false}><Forum /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/forum/:topicId" 
        element={session ? <MainLayout title="Fórum da Turma" useContainer={false}><Forum /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/noticias" 
        element={session ? <MainLayout title="Notícias e Vídeos"><News /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/admin/news" 
        element={session ? <MainLayout title="Administrar Notícias"><AdminNews /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/admin/profiles" 
        element={session ? <MainLayout title="Administrar Perfis"><AdminProfiles /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/admin/companies" 
        element={session ? <MainLayout title="Administrar Empresas"><AdminCompanies /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/user-management" 
        element={session ? <MainLayout title="Gerenciar Usuários"><UserManagement /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route 
        path="/user-create" 
        element={session ? <MainLayout title="Cadastrar Usuário"><UserCreate /></MainLayout> : <Navigate to="/login" />} 
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;