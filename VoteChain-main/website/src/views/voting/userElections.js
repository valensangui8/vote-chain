import React, { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient.js'; 
import { ethers } from 'ethers';
import { useHistory } from 'react-router-dom';
import { Link } from 'react-router-dom'; // Asegúrate de tener react-router-dom instalado
import '../../assets/styles/activeElectionsStyle.css'; // Usamos el mismo estilo futurista

const UserElectionsList = () => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [signer, setSigner] = useState(null);
  const history = useHistory();

  // Conectar MetaMask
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

  // Obtener las elecciones activas a las que pertenece el usuario
  const fetchUserElections = async () => {
    try {
      const userAddress = await signer.getAddress();
      const userAddressInLowercase = userAddress.toLowerCase();

      // Obtener el ID del usuario desde la base de datos
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('id')
        .eq('wallet', userAddressInLowercase)
        .single();

      if (userError || !userData) {
        console.error('Error al obtener el usuario:', userError);
        alert('No se encontró un usuario asociado a esta dirección.');
        return;
      }

      const userId = userData.id;

      // Obtener las votaciones activas en las que el usuario puede votar
      const currentTime = new Date().toISOString();
      const { data: voterData, error: voterError } = await supabase
        .from('voters')
        .select('election_id')
        .eq('user_id', userId);

      if (voterError || !voterData) {
        console.error('Error al obtener las elecciones del usuario:', voterError);
        alert('No estás habilitado para ninguna votación.');
        return;
      }

      const electionIds = voterData.map((voter) => voter.election_id);

      // Obtener las elecciones activas de la lista de IDs
      const { data: electionData, error: electionError } = await supabase
        .from('elections')
        .select('*')
        .in('id', electionIds)
        .gt('expiration_date', currentTime);

      if (electionError || !electionData) {
        console.error('Error al obtener las elecciones activas:', electionError);
        return;
      }

      setElections(electionData);
    } catch (error) {
      console.error('Error al obtener las elecciones del usuario:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      await connectMetaMask();
    };
    initialize();
  }, []);

  useEffect(() => {
    if (signer) {
      fetchUserElections();
    }
  }, [signer]);

  const handleElectionClick = (election) => {
    history.push(`/vote?electionId=${election.id}`); // Redirigir a la página de votación
  };

  const handleGoBack = () => {
    history.push('/user/dashboard'); // Redirigir a la página /user/dashboard
  };

  return (
    <div className="active-elections-page">
      <Link to="/user/dashboard">
        <button className="back-button"> ← Volver</button>
      </Link>

      <h2 className="text-3xl text-bold mb-4">Tus Votaciones Activas</h2>
      {elections.length === 0 ? (
        <p>No hay votaciones activas en las que estés habilitado.</p>
      ) : (
        <div className="elections-list">
          {elections.map((election) => (
            <div
              key={election.id}
              className="election-item"
              onClick={() => handleElectionClick(election)}
              style={{ cursor: 'pointer' }}
            >
              <h3>{election.name}</h3>
              <p><strong>Fecha de inicio:</strong> {new Date(election.initial_date).toLocaleString()}</p>
              <p><strong>Fecha de finalización:</strong> {new Date(election.expiration_date).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserElectionsList;
