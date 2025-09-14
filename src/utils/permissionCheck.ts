import { supabase } from '@/integrations/supabase/client';

export interface UserPermissions {
  isAdmin: boolean;
  isDev: boolean;
  permissionLevel: string;
  canAccessAdmin: boolean;
  canManageContent: boolean;
  canManageUsers: boolean;
}

export const checkUserPermissions = async (userId: string): Promise<UserPermissions> => {
  try {
    const { data: profile, error } = await supabase
      .from('cliente')
      .select(`
        is_admin,
        is_dev,
        permissao_id,
        permissoes:nome
      `)
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Erro ao verificar permissões:', error);
      return {
        isAdmin: false,
        isDev: false,
        permissionLevel: 'Free',
        canAccessAdmin: false,
        canManageContent: false,
        canManageUsers: false
      };
    }

    // @ts-ignore - permissoes vem como array do join
    const permissionName = profile.permissoes?.[0]?.nome || 'Free';
    
    const isAdmin = profile.is_admin || false;
    const isDev = profile.is_dev || false;

    // Definir permissões baseadas no nível
    const canAccessAdmin = isAdmin || isDev || permissionName === 'Admin' || permissionName === 'Dev';
    const canManageContent = canAccessAdmin || permissionName === 'Pro';
    const canManageUsers = isAdmin || isDev;

    return {
      isAdmin,
      isDev,
      permissionLevel: permissionName,
      canAccessAdmin,
      canManageContent,
      canManageUsers
    };
  } catch (error) {
    console.error('Erro ao carregar permissões:', error);
    return {
      isAdmin: false,
      isDev: false,
      permissionLevel: 'Free',
      canAccessAdmin: false,
      canManageContent: false,
      canManageUsers: false
    };
  }
};

export const requireAdmin = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.canAccessAdmin;
};

export const requireContentManager = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.canManageContent;
};