import React, { useState, useEffect } from "react";
import { ethers } from 'ethers'; // Asegúrate de tener ethers.js para conectar MetaMask
import { supabase } from '../../supabaseClient'; // Conecta tu cliente de Supabase

// components
import CardStats from "components/Cards/CardStats.js";

export default function HeaderStats() {
  const [signer, setSigner] = useState(null);
  const [elections, setElections] = useState([]);
  const [lastElection, setLastElection] = useState(null);
  const [loading, setLoading] = useState(true);

  // Función para conectar MetaMask y obtener el signer
  const connectMetaMask = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        const signer = await provider.getSigner();
        setSigner(signer);
      } catch (error) {
        console.error('Error al conectar MetaMask:', error);
        alert('Por favor, conecta tu MetaMask para continuar.');
      }
    } else {
      alert('MetaMask no está instalada. Por favor, instálala para continuar.');
    }
  };

  // Función para obtener el ID del usuario desde Supabase a partir de la wallet del usuario
  const getUserIdByWallet = async (walletAddress) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id')
        .eq('wallet', walletAddress);

      if (error) {
        console.error('Error al obtener el user_id:', error);
        return null;
      }
      return data.length > 0 ? data[0].id : null;
    } catch (error) {
      console.error('Error al obtener user_id:', error);
      return null;
    }
  };

  // Función para obtener las elecciones a las que el usuario ha sido invitado
  const fetchElections = async () => {
    try {
      const walletAddress = await signer.getAddress(); // Obtener la dirección de la wallet del usuario
      const userId = await getUserIdByWallet(walletAddress.toLowerCase());

      if (!userId) {
        console.error('No se encontró un usuario con esta dirección de wallet');
        return;
      }

      // Obtener las elecciones a las que el usuario ha sido invitado
      const { data: voterData, error: voterError } = await supabase
        .from('voters')
        .select('election_id')
        .eq('user_id', userId);

      if (voterError) {
        console.error('Error al obtener las elecciones en las que el usuario es votante:', voterError);
        return;
      }

      // Extraer los election_ids del votante y obtener los detalles de esas elecciones
      const electionIds = voterData.map(voter => voter.election_id);

      if (electionIds.length === 0) {
        setElections([]);
        setLoading(false);
        return;
      }

      const { data: electionsData, error: electionsError } = await supabase
        .from('elections')
        .select('*')
        .in('id', electionIds);

      if (electionsError) {
        console.error('Error al obtener los detalles de las elecciones:', electionsError);
        return;
      }

      setElections(electionsData);

      // Actualizar la última elección (la más reciente) basándonos en la fecha
      const lastElection = electionsData.reduce((latest, current) => {
        return new Date(current.initial_date) > new Date(latest.initial_date) ? current : latest;
      }, electionsData[0]);

      setLastElection(lastElection);
    } catch (error) {
      console.error('Error al obtener las votaciones activas:', error);
    } finally {
      setLoading(false);
    }
  };

  // Conectar MetaMask cuando el componente se monta
  useEffect(() => {
    const initialize = async () => {
      await connectMetaMask(); // Conectar MetaMask
    };
    initialize();
  }, []);

  // Cargar las elecciones cuando se obtiene el signer
  useEffect(() => {
    if (signer) {
      fetchElections(); // Fetch elections only if signer is available
    }
  }, [signer]);

  if (loading) {
    return <p>Cargando estadísticas...</p>;
  }

  return (
    <>
      <div className="relative bg-morado-claro md:pt-32 pb-32 pt-12">
  <div className="px-4 md:px-10 mx-auto w-full">
    <div>
      {/* Card stats */}
      <div className="flex justify-between items-center">
        <div className="w-1/2 px-2">
          <CardStats
            statSubtitle="VOTACIONES TOTALES"
            statTitle={elections.length} // Mostramos el número total de votaciones
            statIconName="fas fa-vote-yea"
            statIconColor="bg-red-500"
          />
        </div>
        <div className="w-1/2 px-2">
          <CardStats
            statSubtitle="ULTIMA VOTACIÓN"
            statTitle={lastElection ? lastElection.name : "N/A"} // Mostramos el nombre de la última votación
            statDescripiron="Since last week"
            statIconName="fas fa-calendar-check"
            statIconColor="bg-orange-500"
          />
        </div>
      </div>
    </div>
  </div>
</div>


    </>
  );
}