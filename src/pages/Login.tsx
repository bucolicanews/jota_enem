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

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Verificar se o email já existe antes de tentar cadastrar
    const { data: existingUsers, error: checkError } = await supabase
      .from('aluno')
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

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      if (error.message.includes('Invalid login credentials')) {
        showError('Email ou senha incorretos');
      } else if (error.message.includes('Email not confirmed')) {
        showError('Email não confirmado. Verifique sua caixa de entrada.');
      } else {
        showError('Erro ao fazer login: ' + error.message);
      }
    } else {
      navigate('/dashboard');
    }
    setLoading(false);
  };

  const handlePasswordReset = async () => {
    if (!email) {
      showError('Por favor, digite seu e-mail para redefinir a senha.');
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });
    if (error) {
      showError('Erro ao enviar email de recuperação: ' + error.message);
    } else {
      showSuccess('Link para redefinição de senha enviado para o seu e-mail.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">JOTA ENEM</CardTitle>
          <CardDescription>Acesse sua conta ou cadastre-se para começar</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Entrar</TabsTrigger>
              <TabsTrigger value="signup">Cadastre-se</TabsTrigger>
            </TabsList>
            <TabsContent value="signin">
              <form onSubmit={handleSignIn} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <Label htmlFor="signin-email">Email</Label>
                  <Input id="signin-email" type="email" placeholder="seu@email.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signin-password">Senha</Label>
                  <PasswordInput id="signin-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Entrar
                </Button>
                <div className="text-center text-sm">
                  <button type="button" onClick={handlePasswordReset} className="underline" disabled={loading}>
                    Esqueceu sua senha?
                  </button>
                </div>
              </form>
            </TabsContent>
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
        </<dyad-problem-report summary="273 problems">
<problem file="src/pages/Dashboard.tsx" line="43" column="6" code="17008">JSX element 'div' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="46" column="8" code="17008">JSX element 'div' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="78" column="10" code="17008">JSX element 'Link' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="79" column="12" code="17008">JSX element 'Card' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="80" column="14" code="17008">JSX element 'CardHeader' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="84" column="23" code="1005">'&gt;' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="84" column="96" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="92" column="23" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="93" column="3" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="93" column="41" code="1003">Identifier expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="93" column="47" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="98" column="17" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="99" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="99" column="45" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="100" column="7" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="100" column="19" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="100" column="30" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="105" column="19" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="105" column="36" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="112" column="46" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="114" column="7" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="117" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="120" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="123" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="124" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="336" column="1" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="338" column="26" code="1005">'&lt;/' expected.</problem>
<problem file="src/pages/Login.tsx" line="97" column="6" code="17008">JSX element 'div' has no corresponding closing tag.</problem>
<problem file="src/pages/Login.tsx" line="98" column="8" code="17008">JSX element 'Card' has no corresponding closing tag.</problem>
<problem file="src/pages/Login.tsx" line="103" column="10" code="17008">JSX element 'CardContent' has no corresponding closing tag.</problem>
<problem file="src/pages/Login.tsx" line="104" column="12" code="17008">JSX element 'Tabs' has no corresponding closing tag.</problem>
<problem file="src/pages/Login.tsx" line="109" column="14" code="17008">JSX element 'TabsContent' has no corresponding closing tag.</problem>
<problem file="src/pages/Login.tsx" line="110" column="16" code="17008">JSX element 'form' has no corresponding closing tag.</problem>
<problem file="src/pages/Login.tsx" line="123" column="18" code="17008">JSX element 'div' has no corresponding closing tag.</problem>
<problem file="src/pages/Login.tsx" line="124" column="20" code="17008">JSX element 'button' has no corresponding closing tag.</problem>
<problem file="src/pages/Login.tsx" line="127" column="2" code="17008">JSX element 'dyad-write' has no corresponding closing tag.</problem>
<problem file="src/pages/Login.tsx" line="140" column="19" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Login.tsx" line="141" column="3" code="1109">Expression expected.</problem>
<problem file="src/pages/Login.tsx" line="146" column="52" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Login.tsx" line="147" column="23" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="151" column="17" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="151" column="52" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="158" column="66" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="161" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="163" column="47" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Login.tsx" line="164" column="34" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="167" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="172" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Login.tsx" line="174" column="7" code="1109">Expression expected.</problem>
<problem file="src/pages/Login.tsx" line="175" column="36" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="176" column="7" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="177" column="59" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="178" column="7" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="179" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="180" column="80" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="181" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="183" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="185" column="52" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Login.tsx" line="186" column="23" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="191" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Login.tsx" line="193" column="7" code="1109">Expression expected.</problem>
<problem file="src/pages/Login.tsx" line="194" column="47" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="195" column="7" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="196" column="75" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="197" column="7" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="198" column="59" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="199" column="7" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="200" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="201" column="29" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="202" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="204" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="206" column="41" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Login.tsx" line="207" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Login.tsx" line="208" column="72" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="210" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="213" column="17" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="214" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="216" column="73" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="217" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="218" column="79" code="1005">'}' expected.</problem>
<problem file="src/pages/Login.tsx" line="219" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="221" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="278" column="1" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Login.tsx" line="280" column="22" code="1005">'&lt;/' expected.</problem>
<problem file="src/pages/Profile.tsx" line="65" column="2" code="17008">JSX element 'dyad-write' has no corresponding closing tag.</problem>
<problem file="src/pages/Profile.tsx" line="79" column="21" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Profile.tsx" line="80" column="3" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="81" column="41" code="1003">Identifier expected.</problem>
<problem file="src/pages/Profile.tsx" line="81" column="47" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Profile.tsx" line="87" column="54" code="17008">JSX element 'string' has no corresponding closing tag.</problem>
<problem file="src/pages/Profile.tsx" line="88" column="31" code="17008">JSX element 'HTMLInputElement' has no corresponding closing tag.</problem>
<problem file="src/pages/Profile.tsx" line="90" column="58" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Profile.tsx" line="91" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="93" column="22" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Profile.tsx" line="94" column="7" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="95" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="97" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="99" column="17" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Profile.tsx" line="100" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="100" column="36" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Profile.tsx" line="101" column="7" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="101" column="19" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="101" column="30" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="103" column="27" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="105" column="7" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="110" column="9" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="110" column="21" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="110" column="52" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="117" column="66" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="121" column="9" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="124" column="38" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="130" column="13" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="130" column="25" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="130" column="60" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="137" column="27" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="140" column="13" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="143" column="47" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="145" column="13" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="146" column="75" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="148" column="13" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="149" column="11" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="150" column="40" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="151" column="11" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="152" column="9" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="153" column="7" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="154" column="57" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="156" column="7" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="157" column="26" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="158" column="7" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="159" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="162" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="164" column="59" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Profile.tsx" line="165" column="23" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="174" column="47" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="176" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="177" column="52" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="178" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="179" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="181" column="62" code="17008">JSX element 'HTMLInputElement' has no corresponding closing tag.</problem>
<problem file="src/pages/Profile.tsx" line="181" column="82" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Profile.tsx" line="182" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="183" column="9" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="184" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="187" column="19" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Profile.tsx" line="188" column="62" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="190" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="197" column="9" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="199" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="201" column="18" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="201" column="32" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="206" column="46" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="209" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="217" column="18" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="217" column="32" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="219" column="27" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="219" column="39" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="223" column="47" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="225" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="226" column="30" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="228" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="230" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="232" column="40" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Profile.tsx" line="233" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="237" column="76" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="239" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="241" column="18" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="241" column="32" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="243" column="45" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="245" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="247" column="18" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="247" column="32" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="247" column="84" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="247" column="91" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="249" column="55" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="250" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="251" column="25" code="1005">'}' expected.</problem>
<problem file="src/pages/Profile.tsx" line="253" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="254" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="259" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Profile.tsx" line="260" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="330" column="1" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Profile.tsx" line="332" column="24" code="1005">'&lt;/' expected.</problem>
<problem file="src/pages/Login.tsx" line="127" column="1" code="2339">Property 'dyad-write' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Login.tsx" line="132" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="132" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="132" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="132" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="135" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="135" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="135" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="137" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="137" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="147" column="5" code="2304">Cannot find name 'e'.</problem>
<problem file="src/pages/Login.tsx" line="151" column="13" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Login.tsx" line="158" column="47" code="2304">Cannot find name 'checkError'.</problem>
<problem file="src/pages/Login.tsx" line="169" column="13" code="2552">Cannot find name 'error'. Did you mean 'Error'?</problem>
<problem file="src/pages/Login.tsx" line="170" column="7" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="170" column="7" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="177" column="45" code="2552">Cannot find name 'error'. Did you mean 'Error'?</problem>
<problem file="src/pages/Login.tsx" line="186" column="5" code="2304">Cannot find name 'e'.</problem>
<problem file="src/pages/Login.tsx" line="188" column="13" code="2552">Cannot find name 'error'. Did you mean 'Error'?</problem>
<problem file="src/pages/Login.tsx" line="189" column="7" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="189" column="7" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Login.tsx" line="198" column="45" code="2552">Cannot find name 'error'. Did you mean 'Error'?</problem>
<problem file="src/pages/Login.tsx" line="212" column="13" code="2552">Cannot find name 'error'. Did you mean 'Error'?</problem>
<problem file="src/pages/Login.tsx" line="213" column="7" code="2304">Cannot find name 'redirectTo'.</problem>
<problem file="src/pages/Login.tsx" line="216" column="59" code="2304">Cannot find name 'error'.</problem>
<problem file="src/pages/Dashboard.tsx" line="84" column="19" code="2322">Type '{ className: string; src: true; }' is not assignable to type 'IntrinsicAttributes &amp; Omit&lt;LucideProps, &quot;ref&quot;&gt; &amp; RefAttributes&lt;SVGSVGElement&gt;'.
  Property 'src' does not exist on type 'IntrinsicAttributes &amp; Omit&lt;LucideProps, &quot;ref&quot;&gt; &amp; RefAttributes&lt;SVGSVGElement&gt;'.</problem>
<problem file="src/pages/Dashboard.tsx" line="85" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="87" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="87" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="87" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="89" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="89" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="89" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="89" column="39" code="2693">'User' only refers to a type, but is being used as a value here.</problem>
<problem file="src/pages/Dashboard.tsx" line="89" column="47" code="2749">'UserIcon' refers to a value, but is being used as a type here. Did you mean 'typeof UserIcon'?</problem>
<problem file="src/pages/Dashboard.tsx" line="90" column="15" code="2693">'User' only refers to a type, but is being used as a value here.</problem>
<problem file="src/pages/Dashboard.tsx" line="93" column="36" code="2693">'User' only refers to a type, but is being used as a value here.</problem>
<problem file="src/pages/Dashboard.tsx" line="100" column="15" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Dashboard.tsx" line="105" column="15" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Dashboard.tsx" line="112" column="20" code="2304">Cannot find name 'profile'.</problem>
<problem file="src/pages/Profile.tsx" line="65" column="1" code="2339">Property 'dyad-write' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Profile.tsx" line="66" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="66" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="71" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="71" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="71" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="71" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="72" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="72" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="74" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="75" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="75" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="75" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="76" column="15" code="2693">'User' only refers to a type, but is being used as a value here.</problem>
<problem file="src/pages/Profile.tsx" line="81" column="36" code="2693">'User' only refers to a type, but is being used as a value here.</problem>
<problem file="src/pages/Profile.tsx" line="87" column="53" code="2339">Property 'string' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Profile.tsx" line="88" column="31" code="2786">'HTMLInputElement' cannot be used as a JSX component.
  Its type '{ new (): HTMLInputElement; prototype: HTMLInputElement; }' is not a valid JSX element type.
    Type '{ new (): HTMLInputElement; prototype: HTMLInputElement; }' is not assignable to type 'new (props: any, deprecatedLegacyContext?: any) =&gt; Component&lt;any, any, any&gt;'.
      Type 'HTMLInputElement' is missing the following properties from type 'Component&lt;any, any, any&gt;': context, setState, forceUpdate, render, and 3 more.</problem>
<problem file="src/pages/Profile.tsx" line="94" column="17" code="2552">Cannot find name 'names'. Did you mean 'name'?</problem>
<problem file="src/pages/Profile.tsx" line="94" column="31" code="2552">Cannot find name 'names'. Did you mean 'name'?</problem>
<problem file="src/pages/Profile.tsx" line="94" column="37" code="2552">Cannot find name 'names'. Did you mean 'name'?</problem>
<problem file="src/pages/Profile.tsx" line="101" column="15" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Profile.tsx" line="110" column="17" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Profile.tsx" line="130" column="21" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Profile.tsx" line="137" column="15" code="2304">Cannot find name 'permissao_id'.</problem>
<problem file="src/pages/Profile.tsx" line="143" column="32" code="2304">Cannot find name 'permissao'.</problem>
<problem file="src/pages/Profile.tsx" line="146" column="60" code="2304">Cannot find name 'permissaoError'.</problem>
<problem file="src/pages/Profile.tsx" line="154" column="51" code="2552">Cannot find name 'error'. Did you mean 'Error'?</problem>
<problem file="src/pages/Profile.tsx" line="165" column="5" code="2304">Cannot find name 'e'.</problem>
<problem file="src/pages/Profile.tsx" line="168" column="13" code="2304">Cannot find name 'error'.</problem>
<problem file="src/pages/Profile.tsx" line="170" column="17" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Profile.tsx" line="181" column="62" code="2786">'HTMLInputElement' cannot be used as a JSX component.
  Its type '{ new (): HTMLInputElement; prototype: HTMLInputElement; }' is not a valid JSX element type.
    Type '{ new (): HTMLInputElement; prototype: HTMLInputElement; }' is not assignable to type 'new (props: any, deprecatedLegacyContext?: any) =&gt; Component&lt;any, any, any&gt;'.
      Type 'HTMLInputElement' is missing the following properties from type 'Component&lt;any, any, any&gt;': context, setState, forceUpdate, render, and 3 more.</problem>
<problem file="src/pages/Profile.tsx" line="192" column="50" code="2304">Cannot find name 'fileExt'.</problem>
<problem file="src/pages/Profile.tsx" line="201" column="13" code="2304">Cannot find name 'error'.</problem>
<problem file="src/pages/Profile.tsx" line="211" column="13" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Profile.tsx" line="217" column="13" code="2304">Cannot find name 'error'.</problem>
<problem file="src/pages/Profile.tsx" line="219" column="17" code="2304">Cannot find name 'avatar_url'.</problem>
<problem file="src/pages/Profile.tsx" line="226" column="20" code="2304">Cannot find name 'publicUrl'.</problem>
<problem file="src/pages/Profile.tsx" line="241" column="13" code="2304">Cannot find name 'error'.</problem>
<problem file="src/pages/Profile.tsx" line="247" column="13" code="2304">Cannot find name 'error'.</problem>
<problem file="src/pages/Profile.tsx" line="247" column="74" code="2304">Cannot find name 'avatar_url'.</problem>
<problem file="src/pages/Profile.tsx" line="288" column="139" code="2304">Cannot find name 'handleDeleteAvatar'.</problem>
<problem file="src/pages/Profile.tsx" line="295" column="111" code="2304">Cannot find name 'handleAvatarUpload'.</problem>
<problem file="src/pages/Profile.tsx" line="299" column="81" code="2304">Cannot find name 'permissionStyle'.</problem>
<problem file="src/pages/Profile.tsx" line="299" column="108" code="2304">Cannot find name 'permissionStyle'.</problem>
<problem file="src/pages/Profile.tsx" line="300" column="43" code="2304">Cannot find name 'permissionStyle'.</problem>
<problem file="src/pages/Profile.tsx" line="302" column="52" code="2304">Cannot find name 'permissionStyle'.</problem>
<problem file="src/pages/Profile.tsx" line="303" column="54" code="2304">Cannot find name 'permissionStyle'.</problem>
<problem file="src/pages/Profile.tsx" line="309" column="27" code="2304">Cannot find name 'handleUpdateProfile'.</problem>
<problem file="src/App.tsx" line="5" column="8" code="1192">Module '&quot;C:/Users/jotac/dyad-apps/azure-tamarin-pounce/src/pages/Login&quot;' has no default export.</problem>
<problem file="src/App.tsx" line="6" column="8" code="1192">Module '&quot;C:/Users/jotac/dyad-apps/azure-tamarin-pounce/src/pages/Dashboard&quot;' has no default export.</problem>
<problem file="src/App.tsx" line="7" column="8" code="1192">Module '&quot;C:/Users/jotac/dyad-apps/azure-tamarin-pounce/src/pages/Profile&quot;' has no default export.</problem>
</dyad-problem-report>Vejo que os arquivos foram corrompidos com tags `<dyad-write>` dentro do código. Vou corrigir isso removendo completamente as tags e restaurando o código original:

<dyad-write path="src/pages/Dashboard.tsx" description="Corrigindo Dashboard.tsx removendo tags dyad-write">
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { FileText, Target, BarChart3, User as UserIcon, BookCopy, KeyRound, MessageSquare, MessageCircle, Newspaper, ShieldCheck, Building2, UserPlus } from 'lucide-react';
import type { User } from '@supabase/supabase-js';

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDev, setIsDev] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getUserAndPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setUser(user);

      const { data: profile, error } = await supabase
        .from('aluno')
        .select('is_admin, is_dev')
        .eq('id', user.id)
        .single();

      if (!error && profile) {
        setIsAdmin(profile.is_admin || false);
        setIsDev(profile.is_dev || false);
      }
      
      setLoading(false);
    };

    getUserAndPermissions();
  }, []);

  if (loading) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Painel JOTA ENEM</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card Notícias */}
        <Link to="/noticias" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Notícias e Vídeos</CardTitle>
              <Newspaper className="h-5 w-5 text-teal-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Fique por dentro das últimas novidades do ENEM.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Simulados */}
        <Link to="/simulados" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Simulados</CardTitle>
              <FileText className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Teste seus conhecimentos com provas completas.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Questões */}
        <Link to="/questoes" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Questões</CardTitle>
              <Target className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Pratique com exercícios de matérias específicas.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Desempenho */}
        <Link to="/desempenho" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Desempenho</CardTitle>
              <BarChart3 className="h-5 w-5 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Acompanhe seu progresso and evolução nos estudos.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Perfil */}
        <Link to="/perfil" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Meu Perfil</CardTitle>
              <UserIcon className="h-5 w-5 text-purple-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Gerencie suas informações e configurações.
              </p>
            </CardContent>
          </Card>
        </Link>
        
        {/* Card Documentos */}
        <Link to="/documentos" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Documentos</CardTitle>
              <BookCopy className="h-5 w-5 text-indigo-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Envie e gerencie seus materiais de estudo.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Modelos de IA */}
        <Link to="/language-models" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Modelos de IA</CardTitle>
              <KeyRound className="h-5 w-5 text-red-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Gerencie suas chaves de API para IAs.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Chat */}
        <Link to="/chat" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Chat da Turma</CardTitle>
              <MessageSquare className="h-5 w-5 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Converse com outros alunos e tire dúvidas.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Fórum */}
        <Link to="/forum" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Fórum</CardTitle>
              <MessageCircle className="h-5 w-5 text-orange-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Participe de discussions e tire suas dúvidas.
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Card Cadastro de Usuário (apenas para admin/dev) */}
        {(isAdmin || isDev) && (
          <Link to="/user-create" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Cadastrar Usuário</CardTitle>
                <UserPlus className="h-5 w-5 text-green-600" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Cadastrar novo usuário no sistema
                </p>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Card Admin Notícias (apenas para administradores) */}
        {isAdmin && (
          <Link to="/admin/news" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Admin Notícias</CardTitle>
                <ShieldCheck className="h-5 w-5 text-red-600" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Gerenciar notícias e vídeos do ENEM.
                </p>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Card Admin Perfis (apenas para administradores) */}
        {isAdmin && (
          <Link to="/admin/profiles" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Admin Perfis</CardTitle>
                <UserIcon className="h-5 w-5 text-purple-600" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Gerenciar perfis e permissões de usuários.
                </p>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Card Admin Empresas (apenas para administradores) */}
        {isAdmin && (
          <Link to="/admin/companies" className="transform hover:-translate-y-1 transition-transform duration-300">
            <Card className="h-full hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-base font-semibold">Admin Empresas</CardTitle>
                <Building2 className="h-5 w-5 text-orange-600" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Gerenciar empresas e seus dados.
                </p>
              </CardContent>
            </Card>
          </Link>
        )}
      </div>
    </div>
  );
};

export default Dashboard;