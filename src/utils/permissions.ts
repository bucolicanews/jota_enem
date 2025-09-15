// Importa o cliente Supabase para interagir com o banco de dados.
import { supabase } from '@/integrations/supabase/client';

export interface Permissao {
  id: string;
  nome: string;
  descricao: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserPermissions {
  name: string;
  isProf: boolean;
  isAdmin: boolean;
  isPro: boolean;
}

/**
 * Busca o nome da permissão de um usuário específico, fazendo duas consultas.
 * A primeira para o ID da permissão e a segunda para o nome.
 *
 * @param userId O ID do usuário.
 * @returns O nome da permissão ou 'Usuário' em caso de erro.
 */
export const getPermissaoUsuario = async (userId: string): Promise<string> => {
  try {
    // Passo 1: Buscar o permissao_id do usuário
    const { data: clienteData, error: clienteError } = await supabase
      .from('cliente')
      .select('permissao_id')
      .eq('id', userId)
      .single();

    if (clienteError || !clienteData) {
      console.error('Erro ao buscar o ID da permissão do usuário:', clienteError);
      return 'Usuário';
    }

    const permissaoId = clienteData.permissao_id;

    // Passo 2: Buscar o nome da permissão usando o ID encontrado
    const { data: permissaoData, error: permissaoError } = await supabase
      .from('permissoes')
      .select('nome')
      .eq('id', permissaoId)
      .single();

    if (permissaoError || !permissaoData) {
      console.error('Erro ao buscar o nome da permissão:', permissaoError);
      return 'Usuário';
    }

    // Adicionado log para depurar o nome da permissão retornado
    console.log('Nome da permissão retornado:', permissaoData.nome);

    return permissaoData.nome;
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

export const checkUserPermissions = async (userId: string): Promise<UserPermissions> => {
  const permissionName = await getPermissaoUsuario(userId);

  const isAdmin = permissionName === 'Admin';
  const isProf = permissionName === 'Prof' || isAdmin;
  const isPro = permissionName === 'Pro' || isProf || isAdmin; // Um "Pro" pode ser Pro, Admin ou Dev

  // Adicionado log para depurar as flags de permissão
  console.log('Permissões do usuário:', { name: permissionName, isProf, isAdmin, isPro });

  return {
    name: permissionName,
    isProf,
    isAdmin,
    isPro,
  };
};

export const requireAdmin = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.isProf;
};

// Esta função agora está correta e corresponde à permissão 'isPro'.
export const requireContentManager = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.isPro;
};

// Esta função também corresponde à permissão 'isPro', a menos que 'ContentManager' seja um nível de acesso diferente no futuro. Se forem o mesmo, você pode manter apenas uma.
export const requireProAccess = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.isPro;
};

// Adição da função para verificar se o usuário é um 'Dev'
// Esta função é o que você precisa para o componente AdminCompanies.
export const requireDevAccess = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.isAdmin;
};
