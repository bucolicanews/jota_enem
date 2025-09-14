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
    console.log('🔍 [PERMISSION] Verificando permissões para usuário ID:', userId);
    
    // Consulta simplificada - primeiro buscar apenas o permissao_id
    const { data: profile, error: profileError } = await supabase
      .from('cliente')
      .select('is_admin, is_dev, permissao_id')
      .eq('id', userId)
      .single();

    if (profileError) {
      console.error('❌ [PERMISSION] Erro ao buscar perfil:', profileError);
      return getDefaultPermissions();
    }

    console.log('📊 [PERMISSION] Perfil encontrado:', profile);

    // Se não tem permissao_id, retornar Free
    if (!profile.permissao_id) {
      console.log('⚠️ [PERMISSION] Usuário sem permissao_id, retornando Free');
      return getDefaultPermissions();
    }

    // Buscar o nome da permissão separadamente
    const { data: permissao, error: permissaoError } = await supabase
      .from('permissoes')
      .select('nome')
      .eq('id', profile.permissao_id)
      .single();

    if (permissaoError) {
      console.error('❌ [PERMISSION] Erro ao buscar permissão:', permissaoError);
      return getDefaultPermissions();
    }

    const permissionName = permissao.nome || 'Free';
    const isAdmin = profile.is_admin || false;
    const isDev = profile.is_dev || false;

    console.log('🎯 [PERMISSION] Nível de permissão detectado:', permissionName);

    // Definir permissões baseadas no nível
    const canAccessProFeatures = permissionName === 'Pro' || permissionName === 'Admin' || permissionName === 'Dev';
    const canAccessAdmin = permissionName === 'Admin' || permissionName === 'Dev';
    const canManageContent = canAccessAdmin || permissionName === 'Pro';
    const canManageUsers = permissionName === 'Admin' || permissionName === 'Dev';

    const permissions = {
      isAdmin,
      isDev,
      permissionLevel: permissionName,
      canAccessAdmin,
      canManageContent,
      canManageUsers,
      canAccessProFeatures
    };

    console.log('✅ [PERMISSION] Permissões calculadas:', permissions);
    return permissions;

  } catch (error) {
    console.error('💥 [PERMISSION] Erro ao carregar permissões:', error);
    return getDefaultPermissions();
  }
};

// Função auxiliar para retornar permissões padrão
const getDefaultPermissions = (): UserPermissions => ({
  isAdmin<dyad-problem-report summary="232 problems">
<problem file="src/pages/Dashboard.tsx" line="61" column="6" code="17008">JSX element 'div' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="81" column="8" code="17008">JSX element 'div' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="219" column="45" code="17014">JSX fragment has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="225" column="14" code="17008">JSX element 'Link' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="226" column="16" code="17008">JSX element 'Card' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="231" column="18" code="17008">JSX element 'CardContent' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="232" column="20" code="17008">JSX element 'p' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="241" column="77" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="246" column="77" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="247" column="77" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="249" column="77" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="251" column="77" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="253" column="77" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="255" column="77" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="257" column="77" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="260" column="77" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="264" column="77" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="303" column="79" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="303" column="115" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="305" column="79" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="305" column="115" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="307" column="79" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="307" column="115" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="309" column="80" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="309" column="116" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="311" column="80" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="311" column="116" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="313" column="80" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="313" column="116" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="317" column="2" code="17008">JSX element 'dyad-write' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="326" column="23" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="327" column="3" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="327" column="41" code="1003">Identifier expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="327" column="47" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="328" column="58" code="17008">JSX element 'any' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="330" column="46" code="17008">JSX element 'string' has no corresponding closing tag.</problem>
<problem file="src/pages/Dashboard.tsx" line="332" column="17" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="333" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="333" column="45" code="1382">Unexpected token. Did you mean `{'&gt;'}` or `&amp;gt;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="334" column="7" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="334" column="19" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="334" column="30" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="341" column="19" code="1005">'}' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="341" column="29" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="364" column="5" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="367" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="370" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="371" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="374" column="5" code="1109">Expression expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="375" column="3" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="625" column="1" code="1381">Unexpected token. Did you mean `{'}'}` or `&amp;rbrace;`?</problem>
<problem file="src/pages/Dashboard.tsx" line="627" column="26" code="1005">'&lt;/' expected.</problem>
<problem file="src/pages/Dashboard.tsx" line="233" column="46" code="2339">Property 'dyad-problem-report' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="234" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="234" column="126" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="235" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="235" column="126" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="236" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="236" column="123" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="237" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="237" column="129" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="238" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="238" column="129" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="239" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="239" column="92" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="240" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="240" column="134" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="241" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="241" column="89" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="242" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="242" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="243" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="243" column="140" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="244" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="244" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="245" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="245" column="95" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="246" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="246" column="89" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="247" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="247" column="89" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="248" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="248" column="133" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="249" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="249" column="89" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="250" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="250" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="251" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="251" column="89" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="252" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="252" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="253" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="253" column="89" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="254" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="254" column="133" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="255" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="255" column="89" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="256" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="256" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="257" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="257" column="89" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="258" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="258" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="259" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="259" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="260" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="260" column="89" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="261" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="261" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="262" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="262" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="263" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="263" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="264" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="264" column="89" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="265" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="265" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="266" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="266" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="267" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="267" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="268" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="268" column="95" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="269" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="269" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="270" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="270" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="271" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="271" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="272" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="272" column="95" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="273" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="273" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="274" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="274" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="275" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="275" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="276" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="276" column="95" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="277" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="277" column="132" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="278" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="278" column="92" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="279" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="279" column="156" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="280" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="280" column="152" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="281" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="281" column="153" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="282" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="282" column="150" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="283" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="283" column="150" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="284" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="284" column="144" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="285" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="285" column="102" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="286" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="286" column="143" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="287" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="287" column="123" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="288" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="288" column="100" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="289" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="289" column="108" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="290" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="290" column="100" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="291" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="291" column="110" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="292" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="292" column="102" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="293" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="293" column="137" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="294" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="294" column="137" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="295" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="295" column="100" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="296" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="296" column="138" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="297" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="297" column="101" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="298" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="298" column="102" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="299" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="299" column="142" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="300" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="300" column="142" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="301" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="301" column="142" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="302" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="302" column="170" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="303" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="303" column="71" code="2304">Cannot find name 'children'.</problem>
<problem file="src/pages/Dashboard.tsx" line="304" column="101" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="305" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="305" column="71" code="2304">Cannot find name 'children'.</problem>
<problem file="src/pages/Dashboard.tsx" line="306" column="101" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="307" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="307" column="71" code="2304">Cannot find name 'children'.</problem>
<problem file="src/pages/Dashboard.tsx" line="308" column="101" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="309" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="309" column="72" code="2304">Cannot find name 'children'.</problem>
<problem file="src/pages/Dashboard.tsx" line="310" column="101" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="311" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="311" column="72" code="2304">Cannot find name 'children'.</problem>
<problem file="src/pages/Dashboard.tsx" line="312" column="101" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="313" column="1" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="313" column="72" code="2304">Cannot find name 'children'.</problem>
<problem file="src/pages/Dashboard.tsx" line="314" column="101" code="2339">Property 'problem' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="315" column="1" code="2339">Property 'dyad-problem-report' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="317" column="1" code="2339">Property 'dyad-write' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="318" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="320" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="320" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="320" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="322" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="322" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="322" column="10" code="2695">Left side of comma operator is unused and has no side effects.</problem>
<problem file="src/pages/Dashboard.tsx" line="322" column="39" code="2693">'User' only refers to a type, but is being used as a value here.</problem>
<problem file="src/pages/Dashboard.tsx" line="322" column="47" code="2749">'UserIcon' refers to a value, but is being used as a type here. Did you mean 'typeof UserIcon'?</problem>
<problem file="src/pages/Dashboard.tsx" line="323" column="15" code="2693">'User' only refers to a type, but is being used as a value here.</problem>
<problem file="src/pages/Dashboard.tsx" line="327" column="36" code="2693">'User' only refers to a type, but is being used as a value here.</problem>
<problem file="src/pages/Dashboard.tsx" line="328" column="57" code="2339">Property 'any' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="330" column="45" code="2339">Property 'string' does not exist on type 'JSX.IntrinsicElements'.</problem>
<problem file="src/pages/Dashboard.tsx" line="334" column="15" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Dashboard.tsx" line="341" column="15" code="2304">Cannot find name 'data'.</problem>
<problem file="src/pages/Dashboard.tsx" line="355" column="25" code="2304">Cannot find name 'profile'.</problem>
<problem file="src/pages/Dashboard.tsx" line="356" column="18" code="2552">Cannot find name 'permissions'. Did you mean 'Permissions'?</problem>
<problem file="src/pages/Dashboard.tsx" line="357" column="23" code="2304">Cannot find name 'permissions'.</problem>
<problem file="src/pages/Dashboard.tsx" line="358" column="21" code="2304">Cannot find name 'profile'.</problem>
<problem file="src/pages/Dashboard.tsx" line="359" column="19" code="2304">Cannot find name 'profile'.</problem>
<problem file="src/App.tsx" line="7" column="8" code="1192">Module '&quot;C:/Users/jotac/dyad-apps/azure-tamarin-pounce/src/pages/Dashboard&quot;' has no default export.</problem>
</dyad-problem-report>Vou corrigir todos os erros TypeScript restaurando completamente o arquivo Dashboard.tsx e garantindo que está limpo e funcional:

<dyad-write path="src/pages/Dashboard.tsx" description="Restaurar completamente o Dashboard.tsx sem erros">
import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { FileText, Target, BarChart3, User as UserIcon, BookCopy, KeyRound, MessageSquare, MessageCircle, Newspaper, ShieldCheck, Building2, UserPlus } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import { checkUserPermissions } from '@/utils/permissionCheck';

const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [userPermissions, setUserPermissions] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [debugInfo, setDebugInfo] = useState<string>('');

  useEffect(() => {
    const getUserAndPermissions = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setUser(user);
      console.log('👤 [DASHBOARD] Usuário logado:', user.email, 'ID:', user.id);

      // Buscar informações detalhadas do perfil para debug
      const { data: profile } = await supabase
        .from('cliente')
        .select('permissao_id, is_admin, is_dev')
        .eq('id', user.id)
        .single();

      console.log('📋 [DASHBOARD] Perfil do banco:', profile);

      const permissions = await checkUserPermissions(user.id);
      console.log('🔐 [DASHBOARD] Permissões retornadas:', permissions);
      
      // Debug info detalhada
      setDebugInfo(`
        Usuário: ${user.email} | 
        Permissão ID: ${profile?.permissao_id || 'NULL'} | 
        Nível: ${permissions.permissionLevel} | 
        Acesso Pro: ${permissions.canAccessProFeatures} |
        is_admin: ${profile?.is_admin} | 
        is_dev: ${profile?.is_dev}
      `);
      
      setUserPermissions(permissions);
      setLoading(false);
    };

    getUserAndPermissions();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen"><div>Carregando permissões...</div></div>;
  }

  if (!userPermissions) {
    return <div className="flex items-center justify-center min-h-screen"><div>Erro ao carregar permissões</div></div>;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Painel JOTA ENEM</h1>
      
      {/* Debug info */}
      <div className="bg-yellow-100 border border-yellow-400 p-3 rounded-md">
        <p className="text-sm text-yellow-800 font-mono whitespace-pre-wrap">
          🔍 DEBUG: {debugInfo}
        </p>
        <p className="text-xs text-yellow-600 mt-2">
          Verifique o console do navegador para logs detalhados
        </p>
      </div>

      <div className="text-sm text-muted-foreground">
        Nível de acesso: <span className="font-semibold capitalize">{userPermissions.permissionLevel.toLowerCase()}</span>
        {userPermissions.canAccessProFeatures && (
          <span className="ml-2 bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">PRO</span>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Cards básicos para todos os usuários */}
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

        <Link to="/forum" className="transform hover:-translate-y-1 transition-transform duration-300">
          <Card className="h-full hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">Fórum</CardTitle>
              <MessageCircle className="h-5 w-5 text-orange-500" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Participe de discussões e tire suas dúvidas.
              </p>
            </CardContent>
          </Card>
        </Link>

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

        {/* Cards PRO - Apenas para Pro, Admin e Dev */}
        {userPermissions.canAccessProFeatures && (
          <>
            <div className="col-span-full">
              <h2 className="text-xl font-semibold mb-4 text-blue-600">Recursos PRO</h2>
            </div>
            
            <Link to="/simulados" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/questoes" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/desempenho" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-base font-semibold">Desempenho</CardTitle>
                  <BarChart3 className="h-5 w-5 text-yellow-500" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Acompanhe seu progresso e evolução nos estudos.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link to="/documentos" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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

            <Link to="/language-models" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-200">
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
          </>
        )}

        {/* Cards ADMIN - Apenas para Admin e Dev */}
        {userPermissions.canAccessAdmin && (
          <>
            <div className="col-span-full">
              <h2 className="text-xl font-semibold mb-4 text-purple-600">Recursos ADMIN</h2>
            </div>
            
            <Link to="/user-create" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-purple-200">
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

            <Link to="/admin/news" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-purple-200">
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

            <Link to="/admin/profiles" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-purple-200">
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

            <Link to="/admin/companies" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-purple-200">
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
          </>
        )}

        {/* Cards DEV - Apenas para Dev */}
        {userPermissions.permissionLevel === 'Dev' && (
          <>
            <div className="col-span-full">
              <h2 className="text-xl font-semibold mb-4 text-blue-800">Recursos DEV</h2>
            </div>
            
            <Link to="/admin/permissoes" className="transform hover:-translate-y-1 transition-transform duration-300">
              <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-blue-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-base font-semibold">Admin Permissões</CardTitle>
                  <ShieldCheck className="h-5 w-5 text-blue-600" />
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Gerenciar níveis de permissão do sistema.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;