import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';

const Index = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="text-center max-w-2xl w-full">
        <h1 className="text-4xl font-bold mb-4">Bem-vindo ao JOTA ENEM!</h1>
        <p className="text-xl text-gray-600 mb-8">
          Você está logado como: {user?.email}
        </p>
        <Button onClick={handleLogout}>Sair</Button>
      </div>
    </div>
  );
};

export default Index;