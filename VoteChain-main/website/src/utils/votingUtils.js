import { supabase } from '../supabaseClient.js'; // Ajusta la ruta según tu proyecto
  import Swal from 'sweetalert2'; // Importa SweetAlert2
  import {data} from "autoprefixer"; // Ajusta la ruta según tu proyecto

  
  // Función para obtener el contrato de votación del usuario a la qe esta habilitado
//MUY IMPORTANTE COMO VAMOS A HACER PARA AGARRAR CUANDO YA HAYAN VARIAS VOTACIONES PARA ESE USUARIO
//PERO QUE SOLO PUEDA VOTAR LA QUE ESTA CORRIENDO AHORA

  // Función para obtener el contrato de votación del usuario
  export const getVotingContract = async (signer) => {
    try {
      const userAddress = await signer.getAddress();
      const userAddressInMinus = userAddress.toLowerCase();
  
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('id')  // Obtenemos el ID (owner_id) del usuario
        .eq('wallet', userAddressInMinus)  // Asumiendo que 'wallet' es la columna que almacena la dirección de MetaMask
        .single();
  
      if (userError || !userData) {
        Swal.fire({
          icon: "error",
          title: "Usuario no encontrado",
          text: "No se encontró un usuario asociado a esta dirección.",
        });
        return null;
      }
  
      const VoterId = userData.id;  // Este es el owner_id del que quiere ir a votar
      // Consultar la base de datos para ver si el usuario está habilitado para votar
      const { data: voterData, error } = await supabase
        .from('voters')
        .select('election_id')
        .eq('user_id', VoterId)
        .single();

        
       //MUY IMPORTANTE COMO VAMOS A HACER PARA AGARRAR CUANDO YA HAYAN VARIAS VOTACIONES PARA ESE USUARIO
       //PERO QUE SOLO PUEDA VOTAR LA QUE ESTA CORRIENDO AHORA
  
      if (error || !voterData) {
        Swal.fire({
          icon: "error",
          title: "Habilitación no encontrada",
          text: "No estás habilitado para ninguna votación.",
        });
        return null;
      }
  
      const electionId = voterData.election_id;
  
      // Obtener el contrato de la elección correspondiente
      const { data: electionData, error: electionError } = await supabase
        .from('elections')
        .select('contract')
        .eq('id', electionId)
        .single();
  
      if (electionError || !electionData) {
        Swal.fire({
          icon: "error",
          title: "Elección no encontrada",
          text: "No se encontró la elección asociada.",
        });
        return null;
      }
  
      return electionData.contract; // Devuelve el contrato correspondiente
    } catch (error) {
      console.error("Error al obtener el contrato de votación:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Hubo un problema al verificar tu votación.",
      });
      return null;
    }
  };
  
  
  // Función para obtener el contrato de la votación del organizador basado en owner_id
  export const getVotingContractByOwner = async (signer) => {
    try {
      // Obtener la dirección de la wallet del organizador desde MetaMask
      const userAddress = await signer.getAddress();
      const userAddressInMinus = userAddress.toLowerCase();

  
      // Buscar el owner_id en la tabla 'users' utilizando la dirección de la wallet
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('id')  // Obtenemos el ID (owner_id) del usuario
        .eq('wallet', userAddressInMinus)  // Asumiendo que 'wallet' es la columna que almacena la dirección de MetaMask
        .single();
  
      if (userError || !userData) {
        Swal.fire({
          icon: "error",
          title: "Usuario no encontrado",
          text: "No se encontró un usuario asociado a esta dirección.",
        });
        return null;
      }
  
      const ownerId = userData.id;  // Este es el owner_id del organizador
  
      // Ahora obtenemos el contrato asociado a este owner_id en la tabla 'elections'
      const { data: electionData, error: electionError } = await supabase
        .from('elections')
        .select('contract')
        .eq('owner_id', ownerId)
        .single();
        
  
      if (electionError || !electionData) {
        Swal.fire({
          icon: "error",
          title: "Votación no encontrada",
          text: "No se encontró ninguna votación asociada a este organizador.",
        });
        return null;
      }
  
      return electionData.contract;  // Devuelve el contrato correspondiente
      
    } catch (error) {
      console.error("Error al obtener el contrato de votación del organizador:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Hubo un problema al obtener el contrato.",
      });
      return null;
    }
  };