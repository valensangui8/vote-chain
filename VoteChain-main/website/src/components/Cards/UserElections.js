import React, { useState, useEffect } from "react";
import { ethers } from 'ethers'; // Asegúrate de tener ethers.js para conectar MetaMask
import { supabase } from '../../supabaseClient'; // Conecta tu cliente de Supabase
import Swal from 'sweetalert2'; // Importa SweetAlert2

const contractABI = [
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "_votingDurationInMinutes",
        "type": "uint256"
      }
    ],
    "stateMutability": "nonpayable",
    "type": "constructor"
  },
  {
    "anonymous": false,
    "inputs": [
      {
        "indexed": false,
        "internalType": "address",
        "name": "voter",
        "type": "address"
      },
      {
        "indexed": false,
        "internalType": "uint256",
        "name": "candidate",
        "type": "uint256"
      }
    ],
    "name": "VoteCasted",
    "type": "event"
  },
  {
    "inputs": [
      {
        "internalType": "address[]",
        "name": "_voters",
        "type": "address[]"
      }
    ],
    "name": "addEligibleVoters",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "name": "eligibleWallets",
    "outputs": [
      {
        "internalType": "bool",
        "name": "",
        "type": "bool"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "getResults",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      },
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "organizer",
    "outputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalVotesCandidate1",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "totalVotesCandidate2",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "uint256",
        "name": "candidate",
        "type": "uint256"
      }
    ],
    "name": "vote",
    "outputs": [],
    "stateMutability": "nonpayable",
    "type": "function"
  },
  {
    "inputs": [
      {
        "internalType": "address",
        "name": "",
        "type": "address"
      }
    ],
    "name": "voters",
    "outputs": [
      {
        "internalType": "bool",
        "name": "hasVoted",
        "type": "bool"
      },
      {
        "internalType": "uint256",
        "name": "candidateVotedFor",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  },
  {
    "inputs": [],
    "name": "votingDeadline",
    "outputs": [
      {
        "internalType": "uint256",
        "name": "",
        "type": "uint256"
      }
    ],
    "stateMutability": "view",
    "type": "function"
  }
];

export default function UserElections() {
  const [signer, setSigner] = useState(null);
  const [elections, setElections] = useState([]);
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

  /*const handleGetResults = async (contractAddress) => {
    try {
      if (!window.ethereum) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Por favor, conecta tu MetaMask para continuar.',
        });
        return;
      }
  
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
  
      // Conectar al contrato usando la dirección del contrato y el ABI
      const contract = new ethers.Contract(contractAddress, contractABI, signer);
  
      // Llamar a la función getResults del contrato
      const results = await contract.getResults();
  
      // Mostrar los resultados (puedes cambiar la manera de mostrarlos según tu necesidad)
      Swal.fire({
        icon: 'success',
        title: 'Resultados',
        html: `Votos para el candidato 1: ${results[0]}<br>Votos para el candidato 2: ${results[1]}`,
      });
    } catch (error) {
      console.error('Error al obtener los resultados:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Votación actualmente activa.',
      });
    }
  };*/

//CAMBIO X ESTA QUE ES IGAUL A LA DE LA PANTALLA DE PUBLIC
  const handleGetResults = async (contractAddress, electionId) => {
      try {
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        const contract = new ethers.Contract(contractAddress, contractABI, provider);
    
        // Obtener los resultados desde el contrato
        const results = await contract.getResults();
    
        // Obtener los nombres de los candidatos desde Supabase
        const { data: candidates, error: candidateError } = await supabase
          .from('candidates')
          .select('id, name')
          .eq('election_id', electionId);
    
        if (candidateError || !candidates || candidates.length < 2) {
          console.error("Error al obtener los nombres de los candidatos:", candidateError);
          Swal.fire({
            title: 'Error',
            text: 'No se pudieron obtener los nombres de los candidatos.',
            icon: 'error',
            confirmButtonText: 'Ok'
          });
          return;
        }
    
        // Mostrar los resultados con los nombres de los candidatos
        Swal.fire({
          title: 'Resultados',
          text: `${candidates[0].name}: ${results[0]} votos  -- ${candidates[1].name}: ${results[1]} votos`,
          icon: 'success',
          confirmButtonText: 'Ok'
        });
      } catch (error) {
        console.error("Error al obtener los resultados:", error);
        Swal.fire({
          title: 'Error',
          text: 'No se pudieron obtener los resultados.',
          icon: 'error',
          confirmButtonText: 'Ok'
        });
      }
    };



  if (loading) {
    return <p>Cargando historial de votaciones...</p>;
  }

  return (
    <>
      <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-lg rounded">
        <div className="rounded-t mb-0 px-4 py-3 border-0">
          <div className="flex flex-wrap items-center">
            <div className="relative w-full px-4 max-w-full flex-grow flex-1">
              <h3 className="font-semibold text-xl text-blueGray-700 ">
                Elecciones en las que participas
              </h3>
            </div>
            <div className="relative w-full px-4 max-w-full flex-grow flex-1 text-right">
              { <button
                className="bg-indigo-500 text-white active:bg-indigo-600 text-xs font-bold uppercase px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                type="button"
              >
                Ver todas
              </button> }
            </div>
          </div>
        </div>
        <div className="block w-full overflow-x-auto">
          {/* Tabla de elecciones en las que el usuario participa */}
          <table className="items-center w-full bg-transparent border-collapse">
            <thead>
              <tr>
                <th className="px-6 bg-blueGray-50 text-blueGray-500 align-middle border border-solid border-blueGray-100 py-3 text-s uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                  Elección
                </th>
                <th className="px-6 bg-blueGray-50 text-blueGray-500 align-middle border border-solid border-blueGray-100 py-3 text-s uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                  Fecha
                </th>
                <th className="px-6 bg-blueGray-50 text-blueGray-500 align-middle border border-solid border-blueGray-100 py-3 text-s uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                  Estado
                </th>
                <th className="px-6 bg-blueGray-50 text-blueGray-500 align-middle border border-solid border-blueGray-100 py-3 text-s uppercase border-l-0 border-r-0 whitespace-nowrap font-semibold text-left">
                  Resultado
                </th>
              </tr>
            </thead>
            <tbody>
              {elections.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center pt-2 pb-2">
                    No se encontraron votaciones.
                  </td>
                </tr>
              ) : (
                elections.map((election) => (
                  <tr key={election.id}>
                    <th className="border-t-0 px-6 align-middle border-l-0 border-r-0 text-s whitespace-nowrap p-4 text-left">
                      {election.name}
                    </th>
                    <td className="border-t-0 px-6 align-middle border-l-0 border-r-0 text-s whitespace-nowrap p-4">
                      {new Date(election.initial_date).toLocaleDateString()}
                    </td>
                    <td className="border-t-0 px-6 align-middle border-l-0 border-r-0 text-s whitespace-nowrap p-4">
                      {new Date() < new Date(election.expiration_date) ? 'Activa' : 'Finalizada'}
                    </td>
                    <td className="border-t-0 px-6 align-middle border-l-0 border-r-0 text-s whitespace-nowrap p-4">
                    {new Date() > new Date(election.expiration_date) && election.contract ? (
                      <button
                        className="bg-indigo-500 text-white active:bg-indigo-600 text-xs font-bold uppercase px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150"
                        type="button"
                        onClick={() => handleGetResults(election.contract, election.id)}
                      >
                        Ver resultados
                      </button>
                    ) : (
                      <span className="text-sm text-gray-500">No disponible</span>
                    )}
                  </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}