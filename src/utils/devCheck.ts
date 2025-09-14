import { supabase } from '@/integrations/supabase/client';

export const isUserDev = async (userId: string): Promise<boolean> => {
  try {
    const { data: profile, error } = await supabase
      .from('cliente')
      .select('is_dev')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Erro ao verificar se é DEV:', error);
      return false;
    }

    return profile?.is_dev || false;
  } catch (error) {
    console.error('Erro ao carregar verificação DEV:', error);
    return false;
  }
};

export const requireDev = async (userId: string): Promise<boolean> => {
  return await isUserDev(userId);
};