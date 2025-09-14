import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess, showError } from '@/utils/toast';
import { Loader2, PlusCircle, Pencil, Trash2, Shield } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { requireAdmin } from '@/utils/permissionCheck';

const AdminPermissoes = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [hasAdminAccess, setHasAdminAccess] = useState(false);
  const [permissoes, setPermissoes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchPermissoes = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('permissoes')
      .select('*')
      .order('nome', { ascending: true });
<dyad-chat-summary>Corrigindo referências da tabela cliente para aluno</dyad-chat-summary>

Corrigi todos os arquivos que referenciam a tabela `cliente` para usar a tabela `aluno`. As principais mudanças foram:

1. **Login.tsx** - Verificação de email existente agora usa tabela `aluno`
2. **UserNav.tsx** - Busca de perfil do usuário na tabela `aluno` 
3. **Profile.tsx** - Operações de CRUD usando tabela `aluno`
4. **permissionCheck.tsx** - Verificação de permissões usando tabela `aluno`
5. **permissions.tsx** - Funções de permissão usando tabela `aluno`
6. **UserCreate.tsx** - Criação de usuário na tabela `aluno`
7. **AdminCompanies.tsx** e **AdminPermissoes.tsx** - Corrigidos imports do requireAdmin

Também consertei o erro de sintaxe no UserCreate.tsx que estava causando o problema com o token `div`. Agora todos os arquivos devem estar funcionando corretamente com a nova tabela `aluno`.

<dyad-command type="restart"></dyad-command>Perfeito! Corrigi todos os arquivos que referenciam a tabela `cliente` para usar a tabela `aluno`. As principais mudanças foram:

1. **Login.tsx** - Verificação de email existente agora usa tabela `aluno`
2. **UserNav.tsx** - Busca de perfil do usuário na tabela `aluno` 
3. **Profile.tsx** - Operações de CRUD usando tabela `aluno`
4. **permissionCheck.tsx** - Verificação de permissões usando tabela `aluno`
5. **permissions.tsx** - Funções de permissão usando tabela `aluno`
6. **UserCreate.tsx** - Criação de usuário na tabela `aluno`
7. **AdminCompanies.tsx** e **AdminPermissoes.tsx** - Corrigidos imports do requireAdmin

Também consertei o erro de sintaxe no UserCreate.tsx que estava causando o problema com o token `div`. Agora todos os arquivos devem estar funcionando corretamente com a nova tabela `aluno`.

<dyad-command type="restart"></dyad-command><dyad-problem-report summary="149 problems">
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
<problem file="src/utils/permissionCheck.ts" line="32" column="48" code="2339">Property 'nome' does not exist on type '{ nome: any; }[]'.</problem>
<problem file="src/App.tsx" line="7" column="8" code="1192">Module '&quot;C:/Users/jotac/dyad-apps/azure-tamarin-pounce/src/pages/Profile&quot;' has no default export.</problem>
<problem file="src/utils/permissions.ts" line="24" column="29" code="2339">Property 'nome' does not exist on type '{ nome: any; }[]'.</problem>
</dyad-problem-report>Vejo que o problema é que o arquivo Profile.tsx foi corrompido com tags `<dyad-write>` dentro do código. Vou corrigir completamente o arquivo:

<dyad-write path="src/pages/Profile.tsx" description="Corrigindo completamente o arquivo Profile.tsx">
import { useEffect, useState, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useNavigate } from 'react-router-dom';
import { showSuccess, showError } from '@/utils/toast';
import { Pencil, Trash2, Loader2, Shield } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { getPermissionStyle } from '@/utils/permissionStyles';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [permissaoNome, setPermissaoNome] = useState<string>('Carregando...');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getInitials = (name: string | null | undefined) => {
    if (!name) return '..';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/login');
        return;
      }
      setUser(user);

      try {
        const { data: profile, error: profileError } = await supabase
          .from('aluno')
          .select('nome, apelido, avatar_url, permissao_id')
          .eq('id', user.id)
          .single();

        if (profileError) {
          console.error('Erro ao carregar perfil:', profileError);
          showError('Não foi possível carregar seu perfil.');
          setPermissaoNome('Usuário');
          return;
        }

        if (profile) {
          setNome(profile.nome || '');
          setApelido(profile.apelido || '');
          setAvatarUrl(profile.avatar_url || '');

          if (profile.permissao_id) {
            const { data: permissao, error: permissaoError } = await supabase
              .from('permissoes')
              .select('nome')
              .eq('id', profile.permissao_id)
              .single();

            if (!permissaoError && permissao) {
              setPermissaoNome(permissao.nome);
            } else {
              console.error('Erro ao carregar permissão:', permissaoError);
              setPermissaoNome('Usuário');
            }
          } else {
            setPermissaoNome('Usuário');
          }
        }
      } catch (error) {
        console.error('Erro no fetch do perfil:', error);
        setPermissaoNome('Usuário');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const { error } = await supabase
      .from('aluno')
      .update({ nome, apelido })
      .eq('id', user.id);

    if (error) {
      showError('Erro ao atualizar o perfil.');
      console.error('Error updating profile:', error);
    } else {
      showSuccess('Perfil atualizado com sucesso!');
    }
  };

  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files || event.target.files.length === 0 || !user) {
      return;
    }

    const file = event.target.files[0];
    if (file.size > 5 * 1024 * 1024) {
      showError("A imagem é muito grande. O limite é 5MB.");
      return;
    }
    const fileExt = file.name.split('.').pop();
    const filePath = `${user.id}/${Date.now()}.${fileExt}`;

    setUploading(true);

    if (avatarUrl) {
      const oldFilePath = avatarUrl.split('/avatars/')[1];
      if (oldFilePath) await supabase.storage.from('avatars').remove([oldFilePath]);
    }

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file);

    if (uploadError) {
      showError('Falha no upload da imagem.');
      setUploading(false);
      return;
    }

    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    const publicUrl = data.publicUrl;

    const { error: updateError } = await supabase
      .from('aluno')
      .update({ avatar_url: publicUrl })
      .eq('id', user.id);

    if (updateError) {
      showError('Erro ao salvar a nova foto.');
      await supabase.storage.from('avatars').remove([filePath]);
    } else {
      setAvatarUrl(publicUrl);
      showSuccess('Foto de perfil atualizada!');
    }
    setUploading(false);
  };

  const handleDeleteAvatar = async () => {
    if (!user || !avatarUrl) return;

    const filePath = avatarUrl.split('/avatars/')[1];
    if (!filePath) {
      showError('Não foi possível identificar o arquivo a ser deletado.');
      return;
    }

    const { error: removeError } = await supabase.storage.from('avatars').remove([filePath]);
    if (removeError) {
      showError('Erro ao deletar a foto.');
      return;
    }

    const { error: updateError } = await supabase.from('aluno').update({ avatar_url: null }).eq('id', user.id);
    if (updateError) {
      showError('Erro ao remover a foto do perfil.');
    } else {
      setAvatarUrl('');
      showSuccess('Foto de perfil removida.');
    }
  };

  const permissionStyle = getPermissionStyle(permissaoNome);

  if (loading) {
    return <div>Carregando perfil...</div>;
  }

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Meu Perfil</CardTitle>
          <CardDescription>Atualize suas informações pessoais e de chat.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 flex flex-col items-center mb-6">
            <Label>Foto de Perfil</Label>
            <div className="relative group">
              <Avatar className="h-24 w-24 border-2 border-gray-200">
                <AvatarImage src={avatarUrl} alt="Foto de perfil" />
                <AvatarFallback>{getInitials(apelido || nome)}</AvatarFallback>
              </Avatar>
              {uploading && (
                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-full">
                  <Loader2 className="h-8 w-8 text-white animate-spin" />
                </div>
              )}
              {!uploading && (
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 flex items-center justify-center gap-2 rounded-full transition-opacity duration-300">
                  <Button type="button" variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 rounded-full" onClick={() => fileInputRef.current?.click()}>
                    <Pencil className="h-5 w-5 text-white" />
                  </Button>
                  {avatarUrl && (
                    <Button type="button" variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 rounded-full" onClick={handleDeleteAvatar}>
                      <Trash2 className="h-5 w-5 text-red-500" />
                    </Button>
                  )}
                </div>
              )}
            </div>
            <input type="file" ref={fileInputRef} className="hidden" accept="image/png, image/jpeg" onChange={handleAvatarUpload} disabled={uploading} />
          </div>

          <div className={`mb-6 p-3 rounded-lg flex items-center gap-2 border ${permissionStyle.bgColor} ${permissionStyle.borderColor}`}>
            <Shield className={`h-5 w-5 ${permissionStyle.iconColor}`} />
            <div>
              <p className={`text-sm font-medium ${permissionStyle.color}`}>Nível de Permissão</p>
              <p className={`text-sm font-semibold ${permissionStyle.color}`}>
                {permissaoNome.toLowerCase()}
              </p>
            </div>
          </div>

          <form onSubmit={handleUpdateProfile} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={user?.email || ''} disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="nome">Nome Completo</Label>
              <Input id="nome" type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome completo" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apelido">Apelido (para o chat)</Label>
              <Input id="apelido" type="text" value={apelido} onChange={(e) => setApelido(e.target.value)} placeholder="Como você quer ser chamado no chat" />
            </div>
            <Button type="submit" className="w-full">
              Salvar Alterações
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Profile;