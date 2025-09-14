import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Loader2, MessageSquare, Search, Pencil, Trash2, Send } from 'lucide-react';
import { CreateTopicDialog } from '@/components/CreateTopicDialog';
import { EditTopicDialog } from '@/components/EditTopicDialog';
import { ResizablePanel, ResizablePanelGroup, ResizableHandle } from '@/components/ui/resizable';
import { showSuccess, showError } from '@/utils/toast';
import { cn } from '@/lib/utils';
import type { User } from '@supabase/supabase-js';
import { requirePermission } from '@/utils/permissionCheck'; // Updated import

interface Profile {
  id: string;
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
  forum_comments: { count: number }[];
}

interface Comment {
  id: string;
  user_id: string;
  content: string;
  created_at: string;
  cliente: Profile | null;
}

const Forum = () => {
  const { topicId } = useParams<{ topicId?: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loadingTopics, setLoadingTopics] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loadingTopicDetail, setLoadingTopicDetail] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [hasAccess, setHasAccess] = useState(false); // New state for access control

  const getInitials = (name: string | null | undefined) => {
    if (!name) return '..';
    const names = name.split(' ');
    return names.length > 1 ? `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase() : name.substring(0, 2).toUpperCase();
  };

  const fetchTopics = useCallback(async () => {
    setLoadingTopics(true);
    
    let topicsQuery = supabase
      .from('forum_topics')
      .select('id, user_id, title, created_at, forum_comments(count)')
      .order('created_at', { ascending: false });

    if (searchTerm.trim()) {
      topicsQuery = topicsQuery.ilike('title', `%${searchTerm.trim()}%`);
    }

    const { data: topicsData, error: topicsError } = await topicsQuery;

    if (topicsError) {
      console.error('Error fetching topics:', topicsError);
      showError('Não foi possível carregar os tópicos.');
      setLoadingTopics(false);
      return;
    }

    if (!topicsData || topicsData.length === 0) {
      setTopics([]);
      setLoadingTopics(false);
      return;
    }

    const userIds = [...new Set(topicsData.map((t: any) => t.user_id))];
    const { data: profilesData, error: profilesError } = await supabase
      .from('cliente')
      .select('id, nome, apelido, avatar_url')
      .in('id', userIds);

    if (profilesError) {
      console.error('Error fetching profiles:', profilesError);
    }

    const profilesById = (profilesData || []).reduce((acc: any, p: Profile) => {
      acc[p.id] = p;
      return acc;
    }, {});

    const topicsWithProfiles = topicsData.map((topic: any) => ({
      ...topic,
      cliente: profilesById[topic.user_id] || null,
    }));

    setTopics(topicsWithProfiles as unknown as Topic[]);
    setLoadingTopics(false);
  }, [searchTerm]);

  const fetchTopicDetail = useCallback(async (id: string) => {
    setLoadingTopicDetail(true);
    setSelectedTopic(null);
    setComments([]);

    const { data: topicData, error: topicError } = await supabase
      .from('forum_topics')
      .select('*')
      .eq('id', id)
      .single();

    if (topicError || !topicData) {
      showError('Tópico não encontrado.');
      navigate('/forum');
      setLoadingTopicDetail(false);
      return;
    }

    const { data: commentsData, error: commentsError } = await supabase
      .from('forum_comments')
      .select('*')
      .eq('topic_id', id)
      .order('created_at', { ascending: true });

    if (commentsError) {
      showError('Erro ao carregar comentários.');
    }

    const userIds = new Set<string>();
    userIds.add(topicData.user_id);
    if (commentsData) {
      commentsData.forEach((c: any) => userIds.add(c.user_id));
    }

    const { data: profilesData, error: profilesError } = await supabase
      .from('cliente')
      .select('id, nome, apelido, avatar_url')
      .in('id', Array.from(userIds));

    if (profilesError) {
      showError('Não foi possível carregar os perfis dos usuários.');
    }

    const profilesById = (profilesData || []).reduce((acc: any, p: Profile) => {
      acc[p.id] = p;
      return acc;
    }, {});

    const topicWithProfile = {
      ...topicData,
      cliente: profilesById[topicData.user_id] || null,
    };

    const commentsWithProfiles = (commentsData || []).map((comment: any) => ({
      ...comment,
      cliente: profilesById[comment.user_id] || null,
    }));

    setSelectedTopic(topicWithProfile as Topic);
    setComments(commentsWithProfiles as Comment[]);
    setLoadingTopicDetail(false);
  }, [navigate]);

  useEffect(() => {
    const getUserAndCheckPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUser(user);

      const canAccess = await requirePermission(user.id, 'canAccessForum');
      if (!canAccess) {
        showError('Acesso negado. Você não tem permissão para acessar o fórum.');
        navigate('/dashboard');
        return;
      }
      setHasAccess(true);
    };
    getUserAndCheckPermissions();
  }, [navigate]);

  useEffect(() => {
    if (user && hasAccess) { // Only fetch topics if user has access
      const delayDebounceFn = setTimeout(() => fetchTopics(), 300);
      return () => clearTimeout(delayDebounceFn);
    }
  }, [searchTerm, user, hasAccess, fetchTopics]);

  useEffect(() => {
    if (topicId && hasAccess) { // Only fetch topic detail if user has access
      fetchTopicDetail(topicId);
    } else if (hasAccess) {
      setSelectedTopic(null);
      setComments([]);
    }
  }, [topicId, hasAccess, fetchTopicDetail]);

  const handleSelectTopic = (id: string) => {
    navigate(`/forum/${id}`);
  };

  const handleDeleteTopic = async () => {
    if (!selectedTopic) return;
    if (window.confirm('Tem certeza que deseja deletar este tópico e todos os seus comentários?')) {
      const { error } = await supabase.from('forum_topics').delete().eq('id', selectedTopic.id);
      if (error) showError('Erro ao deletar o tópico.');
      else {
        showSuccess('Tópico deletado com sucesso.');
        navigate('/forum');
        fetchTopics();
      }
    }
  };

  const handleCreateComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !topicId || !newComment.trim()) return;

    const { error } = await supabase
      .from('forum_comments')
      .insert({ user_id: user.id, topic_id: topicId, content: newComment });

    if (error) showError('Erro ao publicar comentário.');
    else {
      setNewComment('');
      fetchTopicDetail(topicId);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (window.confirm('Tem certeza que deseja deletar este comentário?')) {
      const { error } = await supabase.from('forum_comments').delete().eq('id', commentId);
      if (error) showError('Erro ao deletar o comentário.');
      else {
        showSuccess('Comentário deletado.');
        setComments(comments.filter(c => c.id !== commentId));
      }
    }
  };

  if (!hasAccess) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <>
      <EditTopicDialog
        isOpen={isEditing}
        onClose={() => setIsEditing(false)}
        topic={selectedTopic}
        onSuccess={() => {
          if (topicId) fetchTopicDetail(topicId);
          fetchTopics();
        }}
      />
      <div className="flex flex-col h-full">
        <div className="flex-shrink-0 p-4 border-b flex justify-between items-center gap-4 bg-white">
            <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
            </div>
            <CreateTopicDialog user={user} onSuccess={fetchTopics} />
        </div>
        <ResizablePanelGroup direction="horizontal" className="flex-1">
          <ResizablePanel defaultSize={30} minSize={25} maxSize={40}>
            <div className="flex flex-col h-full bg-gray-50">
              <div className="p-4 border-b">
                <h2 className="font-semibold">Tópicos Recentes</h2>
              </div>
              <div className="flex-1 overflow-y-auto">
                {loadingTopics ? <Loader2 className="m-4 h-6 w-6 animate-spin" /> : (
                  <div className="p-2 space-y-2">
                    {topics.map(topic => (
                      <button key={topic.id} onClick={() => handleSelectTopic(topic.id)} className={cn("w-full text-left p-3 rounded-lg transition-colors", topicId === topic.id ? "bg-blue-100" : "hover:bg-gray-100")}>
                        <p className="font-semibold text-sm truncate">{topic.title}</p>
                        <div className="flex justify-between items-center text-xs text-muted-foreground mt-2">
                          <div className="flex items-center gap-2 truncate">
                            <Avatar className="h-5 w-5"><AvatarImage src={topic.cliente?.avatar_url || ''} /><AvatarFallback>{getInitials(topic.cliente?.apelido)}</AvatarFallback></Avatar>
                            <span className="truncate">{topic.cliente?.apelido || topic.cliente?.nome || 'Aluno'}</span>
                          </div>
                          <div className="flex items-center gap-1 flex-shrink-0"><MessageSquare className="h-3 w-3" />{topic.forum_comments[0]?.count || 0}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={70}>
            <div className="h-full flex flex-col bg-white">
              {loadingTopicDetail ? <div className="flex-1 flex items-center justify-center"><Loader2 className="h-10 w-10 animate-spin" /></div> :
               !selectedTopic ? <div className="flex-1 flex items-center justify-center text-muted-foreground">Selecione um tópico para ver os detalhes</div> :
               (
                <>
                  <div className="p-4 border-b">
                    <div className="flex justify-between items-start">
                      <div>
                        <h1 className="text-xl font-bold text-gray-800">{selectedTopic.title}</h1>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <Avatar className="h-6 w-6"><AvatarImage src={selectedTopic.cliente?.avatar_url || ''} /><AvatarFallback>{getInitials(selectedTopic.cliente?.apelido)}</AvatarFallback></Avatar>
                          <span>Criado por {selectedTopic.cliente?.apelido || selectedTopic.cliente?.nome} em {new Date(selectedTopic.created_at).toLocaleString('pt-BR')}</span>
                        </div>
                      </div>
                      {user?.id === selectedTopic.user_id && (
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}><Pencil className="mr-2 h-4 w-4" /> Editar</Button>
                          <Button variant="destructive" size="sm" onClick={handleDeleteTopic}><Trash2 className="mr-2 h-4 w-4" /> Deletar</Button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    <Card>
                      <CardContent className="p-6 whitespace-pre-wrap">{selectedTopic.content}</CardContent>
                    </Card>
                    <h2 className="text-lg font-semibold text-gray-800">Comentários ({comments.length})</h2>
                    {comments.map(comment => {
                      const isCurrentUserComment = user?.id === comment.user_id;
                      return (
                        <Card key={comment.id}>
                          <CardHeader className="flex flex-row justify-between items-start p-4">
                            {isCurrentUserComment ? (
                              <>
                                <div className="flex items-center gap-3">
                                  <Avatar className="h-10 w-10"><AvatarImage src={comment.cliente?.avatar_url || ''} /><AvatarFallback>{getInitials(comment.cliente?.apelido)}</AvatarFallback></Avatar>
                                  <div>
                                    <p className="font-semibold">{comment.cliente?.apelido || comment.cliente?.nome}</p>
                                    <p className="text-xs text-muted-foreground">{new Date(comment.created_at).toLocaleString('pt-BR')}</p>
                                  </div>
                                </div>
                                <Button variant="ghost" size="icon" onClick={() => handleDeleteComment(comment.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                              </>
                            ) : (
                              <div className="flex items-center gap-3 flex-row-reverse w-full">
                                <Avatar className="h-10 w-10"><AvatarImage src={comment.cliente?.avatar_url || ''} /><AvatarFallback>{getInitials(comment.cliente?.apelido)}</AvatarFallback></Avatar>
                                <div className="text-right">
                                  <p className="font-semibold">{comment.cliente?.apelido || comment.cliente?.nome}</p>
                                  <p className="text-xs text-muted-foreground">{new Date(comment.created_at).toLocaleString('pt-BR')}</p>
                                </div>
                              </div>
                            )}
                          </CardHeader>
                          <CardContent className={cn("px-4 pb-4 whitespace-pre-wrap", !isCurrentUserComment && "text-right")}>
                            {comment.content}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                  <div className="p-4 border-t bg-gray-50">
                    <form onSubmit={handleCreateComment} className="space-y-2">
                      <Textarea value={newComment} onChange={(e) => setNewComment(e.target.value)} placeholder="Escreva sua resposta..." rows={3} />
                      <Button type="submit" disabled={!newComment.trim()}><Send className="mr-2 h-4 w-4" /> Enviar</Button>
                    </form>
                  </div>
                </>
               )}
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </>
  );
};

export default Forum;