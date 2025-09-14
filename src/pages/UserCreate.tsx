import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { useNavigate } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, ArrowLeft, ShieldAlert, Eye, EyeOff } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { requireUserCreator } from '@/utils/permissionCheck';

const UserCreate = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [hasPermission, setHasPermission] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUser(user);

      const canCreate = await requireUserCreator(user.id);
      if (!canCreate) {
        showError('Acesso negado. Apenas administradores e desenvolvedores podem criar usuários.');
        navigate('/dashboard');
        return;
      }
      
      setHasPermission(true);
    };
    checkPermissions();
  }, [navigate]);

  if (!hasPermission) {
    return <div>Verificando permissões...</div>;
  }

  return (
    <div>User Create Content</div>
  );
};

export default UserCreate;