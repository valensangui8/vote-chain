
import React, { useEffect, useState } from 'react';
import { ethers, Contract } from 'ethers';
import { getVotingContractByOwner } from '../../utils/votingUtils.js'; // Importar la función
import { supabase } from '../../supabaseClient.js'; // Conexión a la base de datos
import '../../assets/styles/organizerStyle.css';
import '../../assets/styles/activeElectionsStyle.css';
import emailjs from 'emailjs-com';


import Navbar from "components/Navbars/AuthNavbar.js";
import Footer from "components/Footers/Footer.js";
import Loader from 'components/Loader';
import Swal from "sweetalert2"
import { Link } from 'react-router-dom';

const Organizer = () => {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [contract, setContract] = useState(null);
  const [emails, setEmails] = useState('');
  const [results, setResults] = useState('');
  const [isLoading, setIsLoading] = useState(false);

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


  // Obtener electionId de la URL
  const getElectionIdFromURL = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get('electionId');
  };

  useEffect(() => {
    const connectOrganizer = async () => {
      if (window.ethereum) {
        const newProvider = new ethers.providers.Web3Provider(window.ethereum);
        const newSigner = await newProvider.getSigner();
        setProvider(newProvider);
        setSigner(newSigner);

        const electionId = getElectionIdFromURL();
        if (!electionId) {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se encontró un ID de votación en la URL.',
          });
          return;
        }

        // Cargar el contrato de la votación asociada
        const { data: electionData, error } = await supabase
          .from('elections')
          .select('contract')
          .eq('id', electionId)
          .single();

        if (error || !electionData) {
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'No se encontró la votación asociada al ID.',
          });
          return;
        }

        const contractAddress = electionData.contract;
        const newContract = new Contract(contractAddress, contractABI, newSigner);
        setContract(newContract);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'MetaMask no está instalada',
          text: 'Por favor, instálala para continuar.',
        });
      }
    };

    connectOrganizer();
  }, []);

  const getElectionName = async (electionId) => {
    try {
      const { data: electionData, error: electionError } = await supabase
        .from('elections')
        .select('name')
        .eq('id', electionId)
        .single();
  
      if (electionError || !electionData) {
        console.error('Error al obtener el nombre de la elección:', electionError);
        return null;
      }
  
      return electionData.name;
    } catch (error) {
      console.error("Error al obtener el nombre de la elección:", error);
      return null;
    }
  };

  // Función para agregar votantes utilizando sus correos electrónicos
  const addVoters = async () => {
    setIsLoading(true);
    const emailList = emails.split(',').map((email) => email.trim().toLowerCase()).filter(Boolean);
    let walletAddresses = [];
    let userIds = [];
    const electionId = getElectionIdFromURL();
  
    try {

      const electionName = await getElectionName(electionId);
      for (const email of emailList) {
        console.log('chequeo: ',email);
        const { data: userData, error: userError } = await supabase
          .from('users')
          .select('id, wallet, mail')
          .eq('mail', email)
          .single();
  
        if (userError || !userData) {
          Swal.fire({
            icon: 'warning',
            title: 'Usuario no encontrado',
            text: `El correo ${email} no se encontró.`,
          });
          continue;
        }
  
        walletAddresses.push(userData.wallet);
        userIds.push({ id: userData.id, email: userData.mail });

      }
  
      if (walletAddresses.length > 0) {
        const tx = await contract.addEligibleVoters(walletAddresses);
        await tx.wait();
  
        for (const { id, email } of userIds) {
          const { error: voterError } = await supabase
            .from('voters')
            .insert([{ user_id: id, election_id: electionId }]);
  
          if (!voterError) {
            // Enviar correo electrónico de confirmación
            console.log(email);
            await sendEmailNotification(email, electionName);
          } else {
            console.error(`Error al agregar al votante con ID ${id}:`, voterError);
          }
        }
  
        Swal.fire({
          icon: 'success',
          title: 'Éxito',
          text: 'Votantes agregados y notificados exitosamente.',
        });
      } else {
        Swal.fire({
          icon: 'warning',
          title: 'Advertencia',
          text: 'No se encontraron emails válidos para agregar.',
        });
      }
    } catch (error) {
      console.error("Error al agregar votantes:", error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al agregar los votantes.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const sendEmailNotification = async (recipientEmail, electionName) => {
    try {
      const templateParams = {
        to_email: recipientEmail,
        from_name: 'Votechain',
        to_name: recipientEmail,
        election_name: electionName,
        message: 'You have been invited to vote.',
        reply_to: '',
      };

      await emailjs.send(
        'service_mllvkak', // Reemplaza con tu Service ID
        'template_aiz2up7', // Reemplaza con tu Template ID
        templateParams,
        'BqCD0XantuGr25z-s' // Reemplaza con tu Public Key
      );

      console.log("Correo enviado con éxito.");
    } catch (error) {
      console.error("Error al enviar el correo:", error);
    }
  };
  
  const getResults = async () => {
    try {
      const voteResults = await contract.getResults();
      setResults(`Candidato 1: ${voteResults[0]} votos, Candidato 2: ${voteResults[1]} votos`);
    } catch (error) {
      console.error("Error al obtener los resultados:", error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al obtener los resultados.',
      });
    }
  };

  return (
    <>
      {isLoading ? (
        <Loader message="Cargando datos..." />
      ) : (
        <>
          <main className="">
            <div className="pt-16 organizer-page">
            <div className="cobayo pb-40">
              <Link to="/user/dashboard">
                <button className="back-button"> ← Volver</button>
              </Link>
            </div>
              <div className="voter-section">
                <h2>Agregar Mails elegibles</h2>
                <textarea
                  value={emails}
                  onChange={(e) => setEmails(e.target.value)}
                  placeholder="Direcciones de emails separadas por comas"
                ></textarea>
                <button onClick={addVoters}>Cargar Emails</button>
              </div>
              <div className="voter-section">
                <h2>Resultados de la votación</h2>
                <button onClick={getResults}>Ver resultados</button>
                <p>{results}</p>
              </div>
            </div>
          </main>
        </>
      )}
    </>
  );
};

export default Organizer;
