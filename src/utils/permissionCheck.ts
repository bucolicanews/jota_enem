import { supabase } from '@/integrations/supabase/client';

export interface UserPermissions {
  isAdmin: boolean;
  isDev: boolean;
  permissionLevel: string;
  canAccessAdmin: boolean;
  canManageContent: boolean;
  canManageUsers: boolean;
  canCreateUsers: boolean;
  canManageEverything: boolean;
}

// Objeto de permissões padrão para falhas ou usuários sem permissão
const defaultPermissions: UserPermissions = {
  isAdmin: false,
  isDev: false,
  permissionLevel: 'Free',
  canAccessAdmin: false,
  canManageContent: false,
  canManageUsers: false,
  canCreateUsers: false,
  canManageEverything: false,
};

export const checkUserPermissions = async (userId: string): Promise<UserPermissions> => {
  if (!userId) {
    return defaultPermissions;
  }

  try {
    // Consulta corrigida - usando a sintaxe correta do Supabase para relacionamentos
    const { data: profile, error } = await supabase
      .from('cliente')
      .select(`
        is_admin,
        is_dev,
        permissao_id,
        permissoes ( nome )
      `)
      .eq('id', userId)
      .single();

    if (error || !profile) {
      console.error('Erro ao verificar permissões ou perfil não encontrado:', error);
      return defaultPermissions;
    }

    const isAdmin = profile.is_admin || false;
    const isDev = profile.is_dev || false;
    
    // CORREÇÃO: O Supabase retorna um array de objetos para relacionamentos
    // @ts-ignore - permissoes vem como array
    const permissionName = profile.permissoes?.[0]?.nome || 'Free';

    // LÓGICA HIERÁRQUICA DE PERMISSÕES
    // Um nível superior sempre tem as permissões dos níveis inferiores

    // Apenas DEV tem acesso irrestrito
    const canManageEverything = isDev;

    // DEV e Admin podem gerenciar (criar, editar, deletar) usuários
    const canManageUsers = isDev || isAdmin;
    const canCreateUsers = isDev || isAdmin;
    
    // DEV, Admin e Pro podem gerenciar conteúdo
    const canManageContent = canManageUsers || permissionName === 'Pro';
    
    // DEV, Admin e Pro podem acessar alguma parte do painel de administração
    const canAccessAdmin = canManageContent;

    return {
      isAdmin,
      isDev,
      permissionLevel: permissionName,
      canAccessAdmin,
      canManageContent,
      canManageUsers,
      canCreateUsers,
      canManageEverything,
    };
  } catch (error) {
    console.error('Erro fatal ao carregar permissões:', error);
    return defaultPermissions;
  }
};

// As funções auxiliares continuam funcionando da mesma forma
export const requireAdmin = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.canAccessAdmin;
};

export const requireContentManager = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.canManageContent;
};

export const requireUserManager = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.canManageUsers;
};

export const requireUserCreator = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.canCreateUsers;
};

export const requireFullAccess = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.canManageEverything;
};