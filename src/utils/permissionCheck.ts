import { supabase } from '@/integrations/supabase/client';

export interface UserPermissions {
  isAuthenticated: boolean;
  permissionLevel: string; // 'Free', 'Pro', 'Admin', 'Dev'

  // Page access flags
  canAccessDashboard: boolean;
  canAccessProfile: boolean;
  canAccessDocuments: boolean;
  canAccessLanguageModels: boolean;
  canAccessChat: boolean;
  canAccessForum: boolean;
  canAccessNews: boolean;
  canAccessSimulados: boolean;
  canAccessQuestoes: boolean;

  // Admin/Dev specific page access
  canAccessAdminNews: boolean;
  canAccessAdminProfiles: boolean;
  canAccessAdminCompanies: boolean;
  canAccessAdminPermissoes: boolean;
  canAccessUserCreate: boolean;

  // Action permissions (e.g., for UserCreate page)
  canCreateDevUsers: boolean;
  canCreateAdminUsers: boolean;
  canCreateProUsers: boolean;
  canCreateFreeUsers: boolean;
}

export const checkUserPermissions = async (userId: string | undefined): Promise<UserPermissions> => {
  const defaultPermissions: UserPermissions = {
    isAuthenticated: false,
    permissionLevel: 'Free',
    canAccessDashboard: false,
    canAccessProfile: false,
    canAccessDocuments: false,
    canAccessLanguageModels: false,
    canAccessChat: false,
    canAccessForum: false,
    canAccessNews: false,
    canAccessSimulados: false,
    canAccessQuestoes: false,
    canAccessAdminNews: false,
    canAccessAdminProfiles: false,
    canAccessAdminCompanies: false,
    canAccessAdminPermissoes: false,
    canAccessUserCreate: false,
    canCreateDevUsers: false,
    canCreateAdminUsers: false,
    canCreateProUsers: false,
    canCreateFreeUsers: false,
  };

  if (!userId) {
    return defaultPermissions;
  }

  try {
    const { data: profileData, error: profileError } = await supabase
      .from('cliente')
      .select(`
        is_admin,
        is_dev,
        permissao_id
      `) // Seleciona apenas o permissao_id
      .eq('id', userId)
      .single();

    if (profileError || !profileData) {
      console.error('Erro ao verificar permissões ou perfil não encontrado:', profileError);
      return { ...defaultPermissions, isAuthenticated: true }; // Usuário autenticado, mas sem perfil/permissões encontradas
    }

    let permissionName = 'Free';
    if (profileData.permissao_id) {
      const { data: permissao, error: permissaoError } = await supabase
        .from('permissoes')
        .select('nome')
        .eq('id', profileData.permissao_id)
        .single();

      if (!permissaoError && permissao) {
        permissionName = permissao.nome;
      } else {
        console.warn('Permissão não encontrada para permissao_id:', profileData.permissao_id, permissaoError);
      }
    }
    
    const permissions: UserPermissions = {
      ...defaultPermissions,
      isAuthenticated: true,
      permissionLevel: permissionName,
    };

    // Base permissions for all authenticated users (even 'Free' has some access)
    permissions.canAccessDashboard = true; // All authenticated users can see the dashboard layout
    permissions.canAccessProfile = true;
    permissions.canAccessForum = true;
    permissions.canAccessSimulados = true; // Free users can access simulados

    switch (permissionName) {
      case 'Dev':
        permissions.canAccessDocuments = true;
        permissions.canAccessLanguageModels = true;
        permissions.canAccessChat = true;
        permissions.canAccessNews = true;
        permissions.canAccessQuestoes = true; 
        permissions.canAccessAdminNews = true;
        permissions.canAccessAdminProfiles = true;
        permissions.canAccessAdminCompanies = true;
        permissions.canAccessAdminPermissoes = true;
        permissions.canAccessUserCreate = true;
        permissions.canCreateDevUsers = true;
        permissions.canCreateAdminUsers = true;
        permissions.canCreateProUsers = true;
        permissions.canCreateFreeUsers = true;
        break;
      case 'Admin':
        permissions.canAccessDocuments = true;
        permissions.canAccessLanguageModels = true;
        permissions.canAccessChat = true;
        permissions.canAccessNews = true;
        permissions.canAccessQuestoes = true; 
        permissions.canAccessAdminNews = true;
        permissions.canAccessAdminProfiles = true;
        permissions.canAccessAdminCompanies = true;
        permissions.canAccessAdminPermissoes = true;
        permissions.canAccessUserCreate = true;
        permissions.canCreateProUsers = true;
        permissions.canCreateFreeUsers = true;
        break;
      case 'Pro':
        permissions.canAccessDocuments = true;
        permissions.canAccessLanguageModels = true;
        permissions.canAccessChat = true;
        permissions.canAccessNews = true;
        permissions.canAccessQuestoes = true;
        // Pro users can access Forum and Simulados already set as base
        break;
      case 'Free':
      default:
        // Free users only have base permissions: Dashboard, Profile, Forum, Simulados
        break;
    }

    return permissions;
  } catch (error) {
    console.error('Erro ao carregar permissões:', error);
    return { ...defaultPermissions, isAuthenticated: true };
  }
};

// Tipo auxiliar para extrair chaves que mapeiam para booleanos
type BooleanPermissionKeys = {
  [K in keyof UserPermissions]: UserPermissions[K] extends boolean ? K : never
}[keyof UserPermissions];

// Restringir permissionKey para aceitar apenas chaves que retornam booleanos
export const requirePermission = async (userId: string | undefined, permissionKey: BooleanPermissionKeys): Promise<boolean> => {
  const permissions = await checkUserPermissions(userId);
  return permissions[permissionKey];
};