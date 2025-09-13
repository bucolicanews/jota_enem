import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, ArrowLeft, Pencil, Trash2, Send } from 'lucide-react';
import { EditTopicDialog } from '@/components/EditTopicDialog';
import type { User } from '@supabase/supabase-js';

interface Profile {
  nome: string | null;
  apelido: string | null;
  avatar_url: string | null;
}

interface Topic {
  id: string;
  user_id: string;
  title: string;
  content: string;
  created_at: string;
  cliente: Profile | null;
}

interface Comment {
  id: string;
  user_id: string;
  content: string;
  created_at: string;
  cliente: Profile | null;
}

const TopicDetail = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [topic, setTopic] = useState<Topic | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return '..';
    const names = name.split(' ');
    return names.length > 1 ? `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase() : name.substring(0, 2).toUpperCase();
  };

  const fetchTopicAndComments = useCallback(async () => {
    if (!topicId) return;
    setLoading(true);

    const { data: topicData, error: topicError } = await supabase
      .from('forum_topics')
      .select('*, cliente:user_id ( nome, apelido, avatar_url )')
      .eq('id', topicId)
      .single();

    if (topicError || !topicData) {
      showError('Tópico não encontrado.');
      navigate('/forum');
      return;
    }
    setTopic(topicData as Topic);

    const { data: commentsData, error: commentsError } = await supabase
      .from('forum_comments')
      .select('*, cliente:user_id ( nome, apelido, avatar_url )')
      .eq('topic_id', topicId)
      .order('created_at', { ascending: true });
    
    if (commentsError) {
      showError('Erro ao carregar comentários.');
    } else {
      setComments(commentsData as Comment[]);
    }
    setLoading(false);
  }, [topicId, navigate]);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) navigate('/login');
      setUser(user);
    };
    getUser();
    fetchTopicAndComments();
  }, [navigate, fetchTopicAndComments]);

  const handleDeleteTopic = async () => {
    if (!topic) return;
    if (window.confirm('Tem certeza que deseja deletar este tópico e todos os seus comentários?')) {
      const { error } = await supabase.from('forum_topics').delete().eq('id', topic.id);
      if (error) {
        showError('Erro ao deletar o tópico.');
      } else {
        showSuccess('Tópico deletado com sucesso.');
        navigate('/forum');
      }
    }
  };

  const handleCreateComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !topicId || !newComment.trim()) return;

    const { error } = await supabase
      .from('forum_comments')
      .insert({ user_id: user.id, topic_id: topicId, content: newComment });

    if (error) {
      showError('Erro ao publicar comentário.');
    } else {
      setNewComment('');
      fetchTopicAndComments();
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (window.confirm('Tem certeza que deseja deletar este comentário?')) {
      const { error } = await supabase.from('forum_comments').delete().eq('id', commentId);
      if (error) {
        showError('Erro ao deletar o comentário.');
      } else {
        showSuccess('Comentário deletado.');
        setComments(comments.filter(c => c.id !== commentId));
      }
    }
  };

  if (loading || !topic) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="h-12 w-12 animate-spin" /></div>;
  }

  return (
    <>
      <EditTopicDialog
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        topic={topic}
        onSuccess={() => {
          fetchTopicAndComments();
        }}
      />
      <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
        <header className="mb-8">
          <Link to="/forum" className="text-sm text-blue-600 hover:underline flex items-center gap-2 mb-4">
            <ArrowLeft size={16} />
            Voltar para todos os tópicos
          </Link>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{topic.title}</h1>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                <Avatar className="h-6 w-6"><AvatarImage src={topic.cliente?.avatar_url || ''} /><AvatarFallback>{getInitials(topic.cliente?.apelido)}</AvatarFallback></Avatar>
                <span>Criado por {topic.cliente?.apelido || topic.cliente?.nome} em {new Date(topic.created_at).toLocaleString('pt-BR')}</span>
              </div>
            </div>
            {user?.id === topic.user_id && (
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}><Pencil className="mr-2 h-4 w-4" /> Editar</Button>
                <Button variant="destructive" size="sm" onClick={handleDeleteTopic}><Trash2 className="mr-2 h-4 w-4" /> Deletar</Button>
              </div>
            )}
          </div>
        </header>

        <main className="space-y-8">
          <Card>
            <CardContent className="p-6 whitespace-pre-wrap">{topic.content}</CardContent>
          </Card>

          <h2 className="text-2xl font-bold text-gray-800">Comentários ({comments.length})</h2>
          
          <div className="space-y-4">
            {comments.map(comment => (
              <Card key={comment.id}>
                <CardHeader className="flex flex-row justify-between items-start p-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10"><AvatarImage src={comment.cliente?.avatar_url || ''} /><AvatarFallback>{getInitials(comment.cliente?.apelido)}</AvatarFallback></Avatar>
                    <div>
                      <p className="font-semibold">{comment.cliente?.apelido || comment.cliente?.nome}</p>
                      <p className="text-xs text-muted-foreground">{new Date(comment.created_at).toLocaleString('pt-BR')}</p>
                    </div>
                  </div>
                  {user?.id === comment.user_id && (
                    <Button variant="ghost" size="icon" onClick={() => handleDeleteComment(comment.id)}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  )}
                </CardHeader>
                <CardContent className="px-4 pb-4 whitespace-pre-wrap">{comment.content}</CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader><CardTitle>Deixe seu comentário</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handleCreateComment} className="space-y-4">
                <Textarea value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Escreva sua resposta..." rows={4} />
                <Button type="submit" disabled={!newComment.trim()}><Send className="mr-2 h-4 w-4" /> Enviar Comentário</Button>
              </form>
            </CardContent>
          </Card>
        </main>
      </div>
    </>
  );
};

export default TopicDetail;