import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useNavigate, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { FileText, Target, BarChart3, User as UserIcon, BookCopy, KeyRound, MessageSquare, MessageCircle, Newspaper, ShieldCheck, Building2, Users } from 'lucide-react';
import { UserNav } from '@/components/UserNav';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDev, setIsDev] = useState(false);

  useEffect(() => {
    const getUserAndAdminStatus = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUser(user);

      const { data: profile, error } = await supabase
        .from('cliente')
        .select('is_admin, is_dev')
        .eq('id', user.id)
        .single();

      if (!error) {
        setIsAdmin(profile?.is_admin || false);
        setIsDev(profile?.is_dev || false);
      }
    };
    getUserAndAdminStatus();
  }, [navigate]);

  return (
    <main>
      <p className="text-xl text-gray-600 mb-8">
        Bem-vindo(a) de volta, {user?.email}! O que vamos estudar hoje?
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* ... existing cards ... */}

        {/* Card Gerenciar Usuários (apenas para admin e dev) */}
        {(isAdmin || isDev) && (
          <Link to="/user-management" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Gerenciar Usuários</CardTitle>
                <Users className="h-5 w-5 text-blue-600" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {isDev ? 'Criar e gerenciar usuários, administradores e desenvolvedores' : 'Criar e gerenciar usuários e administradores'}
                </p>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* ... rest of the cards ... */}
      </div>
    </main>
  );
};

export default Dashboard;