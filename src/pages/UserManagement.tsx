import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const UserManagement = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Gerenciamento de Usuários</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-4">
            Funcionalidade de gerenciamento de usuários em desenvolvimento.
          </p>
          <Button onClick={() => navigate('/user-create')}>
            Cadastrar Novo Usuário
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserManagement;