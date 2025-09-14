import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { checkUserPermissions } from '@/utils/permissionCheck';
import { Loader2 } from 'lucide-react';
import { showError } from '@/utils/toast';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredPermission?: 'Free' | 'Pro' | 'Admin' | 'Dev';
  requiredFeature?: 'pro' | 'admin' | 'content' | 'users';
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
          case 'pro':
            access = permissions.canAccessProFeatures;
            break;
          case 'admin':
            access = permissions.canAccessAdmin;
            break;
          case 'content':
            access = permissions.canManageContent;
            break;
          case 'users':
            access = permissions.canManageUsers;
            break;
          default:
            access = false;
        }
      } else {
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