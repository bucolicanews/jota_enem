import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Loader2, MessageSquare } from 'lucide-react';
import { CreateTopicDialog } from '@/components/CreateTopicDialog';
import type { User } from '@supabase/supabase-js';

interface Profile {
  nome: string | null;
  apelido: string | null;
  avatar_url: string | null;
}

interface Topic {
  id: string;
  title: string;
  created_at: string;
  cliente: Profile;
  forum_comments: { count: number }[];
}

const Forum = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return '..';
    const names = name.split(' ');
    return names.length > 1 ? `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase() : name.substring(0, 2).toUpperCase();
  };

  const fetchTopics = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('forum_topics')
      .select('id, title, created_at, cliente ( nome, apelido, avatar_url ), forum_comments ( count )')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching topics:', error);
    } else {
      setTopics(data as unknown as Topic[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    const getUserAndTopics = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
      } else {
        setUser(user);
        fetchTopics();
      }
    };
    getUserAndTopics();
  }, [navigate, fetchTopics]);

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Fórum da Turma</h1>
        <CreateTopicDialog user={user} onSuccess={fetchTopics} />
      </header>

      {loading ? (
        <div className="flex justify-center items-center py-16">
          <Loader2 className="h-12 w-12 animate-spin text-gray-500" />
        </div>
      ) : (
        <main className="space-y-4">
          {topics.length > 0 ? (
            topics.map(topic => (
              <Link to={`/forum/${topic.id}`} key={topic.id} className="block">
                <Card className="hover:bg-gray-50 transition-colors">
                  <CardHeader>
                    <CardTitle>{topic.title}</CardTitle>
                  </CardHeader>
                  <CardFooter className="flex justify-between items-center text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src={topic.cliente?.avatar_url || ''} />
                        <AvatarFallback>{getInitials(topic.cliente?.apelido || topic.cliente?.nome)}</AvatarFallback>
                      </Avatar>
                      <span>{topic.cliente?.apelido || topic.cliente?.nome || 'Aluno'}</span>
                      <span>•</span>
                      <span>{new Date(topic.created_at).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageSquare className="h-4 w-4" />
                      <span>{topic.forum_comments[0]?.count || 0} comentários</span>
                    </div>
                  </CardFooter>
                </Card>
              </Link>
            ))
          ) : (
            <p className="text-center text-gray-500 py-16">Nenhum tópico foi criado ainda. Seja o primeiro!</p>
          )}
        </main>
      )}
    </div>
  );
};

export default Forum;