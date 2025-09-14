import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { checkUserPermissions } from '@/utils/permissionCheck';
import { Loader2 } from 'lucide-react';
import { showError } from '@/utils/toast';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredPermission?: 'Free' | 'Pro' | 'Admin' | 'Dev';
  requiredFeature?: 'pro' | 'users' | 'content' | 'admin'; // Definindo os tipos literais novamente
}

export const ProtectedRoute = ({ 
  children, 
  requiredPermission = 'Free',
  requiredFeature
}: ProtectedRouteProps) => {
  const navigate = useNavigate();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);

  useEffect(() => {
    const checkAccess = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate('/login');
        return;
      }

      const permissions = await checkUserPermissions(user.id);
      
      let access = false;
      
      if (requiredFeature) {
        switch (requiredFeature) {
          case 'pro': // Se a feature requerida é 'pro'
            access = permissions.canAccessProFeatures;
            break;
          case 'users': // Se a feature requerida é 'users' (gerenciar usuários)
            access = permissions.canManageUsers;
            break;
          case 'content': // Se a feature requerida é 'content' (gerenciar conteúdo)
            access = permissions.canManageContent;
            break;
          case 'admin': // Se a feature requerida é 'admin' (acesso total de admin)
            access = permissions.canAccessAdmin;
            break;
          default:
            access = false; // Caso não seja uma feature reconhecida
        }
      } else {
        // Lógica de permissão baseada em nível (Free, Pro, Admin, Dev)
        const permissionLevels = ['Free', 'Pro', 'Admin', 'Dev'];
        const userLevel = permissionLevels.indexOf(permissions.permissionLevel);
        const requiredLevel = permissionLevels.indexOf(requiredPermission);
        
        access = userLevel >= requiredLevel;
      }

      if (!access) {
        showError('Acesso negado. Você não tem permissão para acessar esta página.');
        navigate('/dashboard');
        return;
      }

      setHasAccess(true);
    };

    checkAccess();
  }, [navigate, requiredPermission, requiredFeature]);

  if (hasAccess === null) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!hasAccess) {
    return null;
  }

  return <>{children}</>;
};