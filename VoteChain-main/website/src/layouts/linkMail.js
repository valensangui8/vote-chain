import { supabase } from '../supabaseClient.js';
import Swal from 'sweetalert2'; // Importa SweetAlert2

export const linkEmailToWallet = async (walletAddress, email) => {
  try {
    walletAddress = walletAddress.toLowerCase();
    // Validar el formato del correo electrónico
    const emailRegex = /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/;
    if (!emailRegex.test(email)) {
      Swal.fire({
        icon: "warning",
        title: "Correo inválido",
        text: "Por favor, introduce un correo electrónico válido.",
      });
      return false;
    }

    // Verificar si el correo electrónico ya está asociado a otra wallet
    const { data: existingUser, error: existingUserError } = await supabase
      .from('users')
      .select('wallet')
      .eq('mail', email);

    if (existingUserError) {
      console.error('Error al verificar el correo electrónico:', existingUserError);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error al verificar el correo electrónico.",
      });
      return false;
    }

    if (existingUser && existingUser.length > 0 && existingUser[0].wallet !== walletAddress) {
      Swal.fire({
        icon: "warning",
        title: "Correo ya asociado",
        text: "Este correo electrónico ya está asociado a otra wallet.",
      });
      return false;
    }

    // Actualizar el campo "mail" en la tabla "users" para la wallet correspondiente
    const { data, error } = await supabase
      .from('users')
      .update({ mail: email })
      .eq('wallet', walletAddress)
      .select('mail');

    console.log(data);

    if (error) {
      console.error('Error al vincular el correo electrónico:', error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error al vincular el correo electrónico.",
      });
      return false;
    } else {
      Swal.fire({
        icon: "success",
        title: "Éxito",
        text: `Correo electrónico ${email} se ha vinculado exitosamente.`,
      });
      return true;
    }
  } catch (error) {
    console.error('Error al vincular el correo electrónico:', error);
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Error al vincular el correo electrónico.",
    });
    return false;
  }
};
