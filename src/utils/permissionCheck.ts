import { supabase } from '@/integrations/supabase/client';

export interface UserPermissions {
  isAdmin: boolean;
  isDev: boolean;
  permissionLevel: string;
  canAccessAdmin: boolean;
  canManageContent: boolean;
  canManageUsers: boolean;
  canAccessProFeatures: boolean;
}

export const checkUserPermissions = async (userId: string): Promise<UserPermissions> => {
  try {
    const { data: profile, error } = await supabase
      .from('cliente')
      .select(`
        is_admin,
        is_dev,
        permissao_id,
        permissoes!inner(nome)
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
        canManageUsers: false,
        canAccessProFeatures: false
      };
    }

    // Corrigir acesso ao nome da permissão - o join retorna um array
    const permissionName = profile.permissoes?.[0]?.nome || 'Free';
    
    const isAdmin = profile.is_admin || false;
    const isDev = profile.is_dev || false;

    // Definir permissões baseadas no nível
    const canAccessProFeatures = permissionName === 'Pro' || permissionName === 'Admin' || permissionName === 'Dev';
    const canAccessAdmin = permissionName === 'Admin' || permissionName === 'Dev';
    const canManageContent = canAccessAdmin || permissionName === 'Pro';
    const canManageUsers = permissionName === 'Admin' || permissionName === 'Dev';

    console.log('🔐 Permissões detectadas:', {
      permissionName,
      isAdmin,
      isDev,
      canAccessProFeatures,
      canAccessAdmin,
      canManageContent,
      canManageUsers
    });

    return {
      isAdmin,
      isDev,
      permissionLevel: permissionName,
      canAccessAdmin,
      canManageContent,
      canManageUsers,
      canAccessProFeatures
    };
  } catch (error) {
    console.error('Erro ao carregar permissões:', error);
    return {
      isAdmin: false,
      isDev: false,
      permissionLevel: 'Free',
      canAccessAdmin: false,
      canManageContent: false,
      canManageUsers: false,
      canAccessProFeatures: false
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

export const requireProAccess = async (userId: string): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions.canAccessProFeatures;
};