    import React, { useEffect, useState } from 'react';
    import { ethers, Contract } from 'ethers';
    import Swal from 'sweetalert2';
    import { supabase } from '../../supabaseClient.js'; 
    import { useLocation } from 'react-router-dom';
    import emailjs from 'emailjs-com'; // Importa EmailJS
    import '../../assets/styles/voteStyle.css';
    import Navbar from "components/Navbars/AuthNavbar.js";
    import Footer from "components/Footers/Footer.js";
    import Loader from 'components/Loader.jsx';
    import { Link } from 'react-router-dom'; // Asegúrate de tener react-router-dom instalado

    
    const Vote = () => {
      const [candidates, setCandidates] = useState([]);
      const [isEligible, setIsEligible] = useState(false);
      const [isVoting, setIsVoting] = useState(false);
      const [contract, setContract] = useState(null);
      const location = useLocation();
    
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
    
      const getElectionIdFromURL = () => {
        const params = new URLSearchParams(location.search);
        return params.get('electionId');
      };
    
      const fetchCandidates = async (electionId) => {
        const { data, error } = await supabase
          .from('candidates')
          .select('name, img_url')
          .eq('election_id', electionId);
    
        if (error) {
          Swal.fire({
            icon: 'error',
            title: 'Error al obtener candidatos',
            text: error.message,
          });
          return [];
        }
    
        return data;
      };
    
      const initializeContract = async (electionId) => {
        if (!window.ethereum) {
          Swal.fire({
            icon: 'error',
            title: 'MetaMask no está instalada',
            text: 'Por favor, instálala para continuar.',
          });
          return null;
        }
    
        try {
          const provider = new ethers.providers.Web3Provider(window.ethereum);
          const signer = await provider.getSigner();
    
          const { data: electionData, error: electionError } = await supabase
            .from('elections')
            .select('contract')
            .eq('id', electionId)
            .single();
    
          if (electionError || !electionData) {
            Swal.fire({
              icon: 'error',
              title: 'Error al obtener la dirección del contrato',
              text: 'No se pudo cargar la votación seleccionada.',
            });
            return null;
          }
    
          const contractAddress = electionData.contract;
          const newContract = new Contract(contractAddress, contractABI, signer);
          setContract(newContract);
    
          const userAddress = await signer.getAddress();
          const isEligibleToVote = await newContract.eligibleWallets(userAddress);
          setIsEligible(isEligibleToVote);
        } catch (error) {
          console.error('Error al inicializar el contrato:', error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Hubo un problema al conectar con la votación.',
          });
        }
      };
    
      const sendVoteConfirmationEmail = async (recipientEmail, electionName) => {
        try {
          const templateParams = {
            from_name: 'Votechain',
            to_name: recipientEmail,
            message: 'Your vote has been successfully registered.',
            reply_to: '',
            to_email: recipientEmail,
            election_name: electionName,
          };
    
          await emailjs.send(
            'service_mllvkak', // Reemplaza con tu Service ID
            'template_q7dvg15', // Reemplaza con tu Template ID
            templateParams,
            'BqCD0XantuGr25z-s' // Reemplaza con tu Public Key
          );
    
          console.log("Correo enviado con éxito.");
        } catch (error) {
          console.error("Error al enviar el correo:", error);
        }
      };


      useEffect(() => {
        const fetchElectionDetails = async () => {
          const electionId = getElectionIdFromURL();
          if (!electionId) {
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'No se encontró la elección seleccionada.',
            });
            return;
          }
    
          const candidatesData = await fetchCandidates(electionId);
          setCandidates(candidatesData);
    
          await initializeContract(electionId);
        };
    
        fetchElectionDetails();
      }, []);
    
      const vote = async (candidateIndex) => {
        if (!contract) {
          Swal.fire({
            icon: 'error',
            title: 'Contrato no disponible',
            text: 'El contrato no se ha cargado correctamente. Por favor, recarga la página.',
          });
          return;
        }
    
        try {
          setIsVoting(true);
          const tx = await contract.vote(candidateIndex + 1);
          await tx.wait();
    
          // Obtener el email del usuario
          const userAddress = await contract.signer.getAddress();
          const { data: userData, error: userError } = await supabase
            .from('users')
            .select('mail')
            .eq('wallet', userAddress.toLowerCase())
            .single();
    
          if (userError || !userData) {
            console.error('No se pudo encontrar el correo del usuario:', userError);
            return;
          }
    
          const email = userData.mail;
         // const candidateName = candidates[candidateIndex].name;
          const electionName = candidates[candidateIndex].election_name;
    
          await sendVoteConfirmationEmail(email, electionName);
    
          Swal.fire({
            icon: 'success',
            title: 'Voto emitido con éxito',
            text: 'Tu voto fue registrado exitosamente.',
          });
        } catch (error) {
          Swal.fire({
            icon: 'error',
            title: 'Error al votar',
            text: 'No es posible votar dos veces',
          });
        } finally {
          setIsVoting(false);
        }
      };
    
      return (
        <>
          <div className="voting-page">

          <Link to="userElections">
            <button className="back-button"> ← Volver</button>
         </Link>

            {isEligible ? (
              <div className="candidates-container">
                {candidates.map((candidate, index) => (
                  <div key={index} className="candidate">
                    <img src={candidate.img_url} alt={candidate.name} />
                    <h2>{candidate.name}</h2>
                    <button onClick={() => vote(index)} disabled={isVoting}>
                      {isVoting ? <Loader /> : `Votar por ${candidate.name}`}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p>No estás habilitado para votar o no hay candidatos disponibles.</p>
            )}
          </div>
          <Footer />
        </>
      );
    };
    
    export default Vote;
    