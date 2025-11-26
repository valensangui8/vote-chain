import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient'; // Asegúrate de que supabase esté correctamente configurado
import { ethers } from 'ethers'; // Para conectarse a MetaMask
import { Link } from 'react-router-dom'; // Asegúrate de tener react-router-dom instalado
import '../assets/styles/activeElectionsStyle.css'; // Estilo futurista que mencionamos antes

const ActiveElectionsList = () => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [signer, setSigner] = useState(null);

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

  // Función para obtener el owner_id desde Supabase a partir de la wallet del organizador
  const getOwnerIdByWallet = async (walletAddress) => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('id')
        .eq('wallet', walletAddress);

      if (error) {
        console.error('Error al obtener el owner_id:', error);
        return null;
      }
      return data.length > 0 ? data[0].id : null;
    } catch (error) {
      console.error('Error al obtener owner_id:', error);
      return null;
    }
  };

  // Función para obtener las elecciones creadas por el organizador QUE SIGUEN ACTIVAS
  const fetchElections = async () => {
    try {
      const walletAddress = await signer.getAddress(); // Obtener la dirección de la wallet del organizador
      const ownerId = await getOwnerIdByWallet(walletAddress.toLowerCase());

      if (!ownerId) {
        console.error('No se encontró un usuario con esta dirección de wallet');
        return;
      }

      // Obtener el tiempo actual
      const currentTime = new Date().toISOString();

      const { data, error } = await supabase
        .from('elections')
        .select('*')
        .eq('owner_id', ownerId) // Buscar las votaciones por el owner_id del organizador
        .gt('expiration_date', currentTime); // Filtrar solo las elecciones que siguen activas

      if (error) {
        console.error('Error al obtener las elecciones:', error);
        return;
      }

      setElections(data);
    } catch (error) {
      console.error('Error al obtener las votaciones activas:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      await connectMetaMask(); // Conectar MetaMask
    };
    initialize();
  }, []);

  useEffect(() => {
    if (signer) {
      fetchElections(); // Fetch elections only if signer is available
    }
  }, [signer]);

  const handleElectionClick = (election) => {
    window.location.href = `/organizer?electionId=${election.id}`;
  };

  return (
    <div className="active-elections-page">
      {/* Botón Volver */}
      <Link to="/user/dashboard">
        <button className="back-button"> ← Volver</button>
      </Link>

      <h2 className="text-3xl text-bold mb-4">Votaciones Activas</h2>
      {loading ? (
        <p>Cargando las votaciones...</p>
      ) : elections.length === 0 ? (
        <p>No hay votaciones activas creadas por ti.</p>
      ) : (
        <div className="elections-list">
          {elections.map((election) => (
            <div
              key={election.id}
              className="election-item"
              onClick={() => handleElectionClick(election)} // Redirigir al hacer clic en la votación
              style={{ cursor: 'pointer' }} // Hacer que parezca clicable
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

export default ActiveElectionsList;
