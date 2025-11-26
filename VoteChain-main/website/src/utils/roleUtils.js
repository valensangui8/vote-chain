/*
import { supabase } from '../supabaseClient.js';  // Ajusta la ruta según tu proyecto


export const checkUserRole = async (signer, allowedRoles) => {
  try {
    // Obtener la dirección de la wallet de MetaMask
    const walletAddress = await signer.getAddress();

    // Consultar la base de datos para obtener el role_id del usuario
    const { data, error } = await supabase
      .from('users')
      .select('role_id')
      .eq('wallet', walletAddress);

    if (error) {
      console.error('Error al obtener el rol del usuario:', error);
      alert('Error al verificar el rol del usuario.');
      return false;
    }

    if (data && data.length > 0) {
      const userRoleId = data[0].role_id;
      
      // Verificar si el role_id del usuario está en la lista de roles permitidos
      if (allowedRoles.includes(userRoleId)) {
        return true;  // El usuario tiene un rol autorizado
      } else {
        return false; // El usuario no tiene un rol autorizado
      }
    } else {
//      alert('No se encontró un usuario con esta dirección de wallet.');
      return false;
    }
  } catch (error) {
    console.error('Error al verificar el rol del usuario:', error);
    return false;
  }
};
*/
import { supabase } from '../supabaseClient.js';  // Ajusta la ruta según tu proyecto
import Swal from 'sweetalert2'; // Importa SweetAlert2

export const checkUserRole = async (signer, allowedRoles) => {
  try {
    // Obtener la dirección de la wallet de MetaMask
    const walletAddress = await signer.getAddress();
    const walletAddressInMinus = walletAddress.toLowerCase();

    // Consultar la base de datos para obtener el role_id del usuario
    const { data, error } = await supabase
      .from('users')
      .select('role_id')
      .eq('wallet', walletAddressInMinus);

    if (error) {
      console.error('Error al obtener el rol del usuario:', error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error al verificar el rol del usuario.",
      });
      return false;
    }

    if (data && data.length > 0) {
      const userRoleId = data[0].role_id;
      
      // Verificar si el role_id del usuario está en la lista de roles permitidos
      if (allowedRoles.includes(userRoleId)) {
        return true;  // El usuario tiene un rol autorizado
      } else {
        return false; // El usuario no tiene un rol autorizado
      }
    } else {
      Swal.fire({
        icon: "warning",
        title: "Usuario no encontrado",
        text: "No se encontró un usuario con esta dirección de wallet.",
      });
      return false;
    }
  } catch (error) {
    console.error('Error al verificar el rol del usuario:', error);
    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Hubo un problema al verificar el rol del usuario.",
    });
    return false;
  }
};

