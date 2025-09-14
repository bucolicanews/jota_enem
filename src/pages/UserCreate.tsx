import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { useNavigate } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, ArrowLeft, Eye, EyeOff } from 'lucide-react';

const UserCreate = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [nivelDificuldade, setNivelDificuldade] = useState('iniciante');
  const [permissaoSelecionada, setPermissaoSelecionada] = useState('');
  const [bloqueado, setBloqueado] = useState(false);

  const permissoes = [
    { id: 'free', nome: 'Free' },
    { id: 'pro', nome: 'Pro' },
    { id: 'admin', nome: 'Admin' },
    { id: 'dev', nome: 'Dev' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      showError('Email e senha são obrigatórios.');
      return;
    }

    if (password.length < 6) {
      showError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setLoading(true);

    try {
      // Código de criação de usuário...
    } catch (error: any) {
      showError(error.message || 'Erro ao cadastrar usuário');
      console.error('Erro detalhado:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container max-w-2xl py-8">
      <Button 
        variant="ghost" 
        onClick={() => navigate('/dashboard')} 
        className="mb-6"
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Voltar para o Dashboard
      </Button>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Cadastrar Novo Usuário</CardTitle>
          <CardDescription>
            Preencha os dados para criar um novo usuário no sistema
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Formulário de criação de usuário... */}
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default UserCreate;