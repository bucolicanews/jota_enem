import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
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
        .from('cliente')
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
        {/* ... outros cards do dashboard ... */}
        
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
      </div>
    </div>
  );
};

export default Dashboard;