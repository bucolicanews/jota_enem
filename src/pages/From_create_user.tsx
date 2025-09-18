import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PasswordInput } from '@/components/ui/password-input';
import { showSuccess, showError, showErroEmailJaCadastrado } from '@/utils/toast';
import { Loader2 } from 'lucide-react';

const Cadastro = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { data: existingUsers, error: checkError } = await supabase
      .from('cliente')
      .select('email')
      .eq('email', email)
      .limit(1);

    if (checkError) {
      showError('Erro ao verificar email: ' + checkError.message);
      setLoading(false);
      return;
    }

    if (existingUsers && existingUsers.length > 0) {
      showErroEmailJaCadastrado();
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) {
      if (error.message.includes('already registered') || error.message.includes('already exists')) {
        showErroEmailJaCadastrado();
      } else {
        showError('Erro ao criar conta: ' + error.message);
      }
    } else {
      showSuccess('Cadastro realizado! Verifique seu e-mail para confirmação.');
    }
    setLoading(false);
  };
 
  return (
    <div className=" min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">JOTA ENEM</CardTitle>
          <CardDescription>Cadastre-se para começar</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="signup" className="w-full">
            <TabsList className="grid w-full grid-cols-1">
              <TabsTrigger value="signup">Cadastre-se</TabsTrigger>
            </TabsList>
            <TabsContent value="signup">
              <form onSubmit={handleSignUp} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input id="signup-email" type="email" placeholder="seu@email.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Senha</Label>
                  <PasswordInput id="signup-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Criar Conta
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default Cadastro;