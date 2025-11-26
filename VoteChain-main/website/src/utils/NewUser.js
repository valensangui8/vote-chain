import { supabase } from '../supabaseClient.js';

export async function createNewUser(walletAddress) {
  // Verificar si el usuario ya existe
  const { data: existingUser, error: existingUserError } = await supabase
    .from('users')
    .select('wallet')
    .eq('wallet', walletAddress);

  if (existingUserError) {
    console.error('Error al verificar el usuario:', existingUserError);
    return;
  }

  // Si el usuario no existe, crear un nuevo usuario
  if (!existingUser || existingUser.length === 0) {
    const { error: insertError } = await supabase
      .from('users')
      .insert([
        { wallet: walletAddress, subscription_id: 1, role_id: 1 },
      ]);

    if (insertError) {
      console.error('Error al crear el usuario:', insertError);
    }
  }
}