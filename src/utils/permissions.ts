import { supabase } from '@/integrations/supabase/client';

export interface Permissao {
  id: string;
  nome: string;
  descricao: string | null;
  created_at: string;
  updated_at: string;
}

export const getPermissaoUsuario = async (userId: string): Promise<string> => {
  try {
    const { data, error } = await supabase
      .from('cliente')
      .select(`
        permissao_id,
        permissoes:nome
      `)
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Erro ao buscar permissão:', error);
      return 'Usuário';
    }

    // @ts-ignore - permissoes vem como array do join
    return data.permissoes?.[0]?.nome || 'Usuário';
  } catch (error) {
    console.error('Erro ao carregar permissão:', error);
    return 'Usuário';
  }
};

export const getTodasPermissoes = async (): Promise<Permissao[]> => {
  try {
    const { data, error } = await supabase
      .from('permissoes')
      .select('*')
      .order('nome', { ascending: true });

    if (error) {
      console.error('Erro ao buscar permissões:', error);
      return [];
    }

    return data as Permissao[];
  } catch (error) {
    console.error('Erro ao carregar permissões:', error);
    return [];
  }
};

export const atualizarPermissaoUsuario = async (userId: string, permissaoId: string) => {
  try {
    const { error } = await supabase
      .from('cliente')
      .update({ permissao_id: permissaoId })
      .eq('id', userId);

    if (error) {
      throw error;
    }

    return true;
  } catch (error) {
    console.error('Erro ao atualizar permissão:', error);
    throw error;
  }
};