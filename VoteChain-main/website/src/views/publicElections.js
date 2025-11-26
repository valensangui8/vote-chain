import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient"; // Asegúrate de que Supabase esté configurado
import Navbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
import { ethers } from "ethers";
import Swal from "sweetalert2";


export default function PublicElections() {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);

  // Obtener las elecciones y sus resultados desde Supabase
  const fetchElections = async () => {
    try {
      const { data, error } = await supabase
        .from("elections")
        .select("id, name, initial_date, expiration_date, contract")
        .eq("is_public", 1);


      if (error) {
        console.error("Error al obtener las elecciones:", error);
        return;
      }

      setElections(data);
    } catch (error) {
      console.error("Error al obtener las elecciones públicas:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchElections();
  }, []);


  const contractABI = 
  [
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
        text: `${candidates[0].name}: ${results[0]} votos -- ${candidates[1].name}: ${results[1]} votos`,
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
  

  return (
    <>
      <Navbar />
      <main className="bg-morado-oscuro text-blanco min-h-screen mt-16">
        <div className="container mx-auto px-4 py-8 pt-16 mt-16">
          <h1 className="text-3xl font-bold text-center mb-6 ">Elecciones Públicas</h1>
          {loading ? (
            <p className="text-center">Cargando elecciones...</p>
          ) : elections.length === 0 ? (
            <p className="text-center">No hay elecciones disponibles en este momento.</p>
          ) : (
            <table className="table-auto w-full text-blanco">
              <thead>
                <tr>
                  <th className="px-4 py-2">Nombre</th>
                  <th className="px-4 py-2">Fecha de Inicio</th>
                  <th className="px-4 py-2">Fecha de Finalización</th>
                  <th className="px-4 py-2">Resultados</th>
                </tr>
              </thead>
              <tbody>
                {elections.map((election) => (
                    <tr key={election.id}>
                    <td className="border px-4 py-2 text-center">{election.name}</td>
                    <td className="border px-4 py-2 text-center">
                        {new Date(election.initial_date).toLocaleDateString()}
                    </td>
                    <td className="border px-4 py-2 text-center">
                        {new Date(election.expiration_date).toLocaleDateString()}
                    </td>
                    <td className="border px-4 py-2 text-center">
                        <button
                        className="bg-morado-vivido text-white px-4 py-2 rounded hover:bg-morado-claro"
                        onClick={() => handleGetResults(election.contract, election.id)}
                        >
                        Ver Resultados
                        </button>
                    </td>
                    </tr>
                ))}
                </tbody>

            </table>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
