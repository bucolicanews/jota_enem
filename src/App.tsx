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
import TopicDetail from "./pages/TopicDetail";
import { useEffect, useState } from "react";
import { supabase } from "./integrations/supabase/client";
import type { Session } from "@supabase/supabase-js";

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
        element={session ? <Dashboard /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/perfil" 
        element={session ? <Profile /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/documentos" 
        element={session ? <Documents /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/language-models" 
        element={session ? <LanguageModels /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/chat" 
        element={session ? <Chat /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/forum" 
        element={session ? <Forum /> : <Navigate to="/login" />} 
      />
      <Route 
        path="/forum/:topicId" 
        element={session ? <TopicDetail /> : <Navigate to="/login" />} 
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