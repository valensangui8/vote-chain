import React, { useState, useEffect } from 'react';
import { ethers, ContractFactory } from 'ethers';
import { useHistory } from 'react-router-dom'; // Para redirigir al final
import Navbar from "components/Navbars/AuthNavbar.js";
import Footer from "components/Footers/Footer.js";
import { supabase } from '../../supabaseClient.js'; 
import Swal from 'sweetalert2';
import '../../assets/styles/ContractDeployStyle.css';
import FooterSmall from 'components/Footers/FooterSmall.js';
import Loader from 'components/Loader';
import { Link } from 'react-router-dom';

  

const ContractDeploy = () => {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [votingDuration, setVotingDuration] = useState('');
  const [electionName, setElectionName] = useState('');
  const [candidates, setCandidates] = useState([
    { name: '', img: '', file: null },
    { name: '', img: '', file: null }
  ]);
  const [isDeploying, setIsDeploying] = useState(false);
  const history = useHistory();

  const [isPublic, setIsPublic] = useState(false); // Estado para público o privado


  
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

  const bytecode = '608060405234801561000f575f80fd5b50604051610ee1380380610ee1833981810160405281019061003191906100cb565b335f806101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff160217905550603c8161007d9190610123565b426100889190610164565b60018190555050610197565b5f80fd5b5f819050919050565b6100aa81610098565b81146100b4575f80fd5b50565b5f815190506100c5816100a1565b92915050565b5f602082840312156100e0576100df610094565b5b5f6100ed848285016100b7565b91505092915050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f61012d82610098565b915061013883610098565b925082820261014681610098565b9150828204841483151761015d5761015c6100f6565b5b5092915050565b5f61016e82610098565b915061017983610098565b9250828201905080821115610191576101906100f6565b5b92915050565b610d3d806101a45f395ff3fe608060405234801561000f575f80fd5b5060043610610091575f3560e01c80635c110461116100645780635c1104611461011e578063612032651461013c578063a3ec138d1461015a578063cd1508121461018b578063ee5d92a8146101a957610091565b80630121b93f14610095578063036ee850146100b157806329794d2a146100cf5780634717f97c146100ff575b5f80fd5b6100af60048036038101906100aa9190610695565b6101c5565b005b6100b9610467565b6040516100c691906106cf565b60405180910390f35b6100e960048036038101906100e49190610742565b61046d565b6040516100f69190610787565b60405180910390f35b61010761048a565b6040516101159291906107a0565b60405180910390f35b6101266104de565b60405161013391906106cf565b60405180910390f35b6101446104e4565b60405161015191906107d6565b60405180910390f35b610174600480360381019061016f9190610742565b610507565b6040516101829291906107ef565b60405180910390f35b610193610533565b6040516101a091906106cf565b60405180910390f35b6101c360048036038101906101be9190610966565b610539565b005b60055f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f9054906101000a900460ff1661024e576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161024590610a07565b60405180910390fd5b6001544210610292576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161028990610a6f565b60405180910390fd5b60045f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f015f9054906101000a900460ff161561031e576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161031590610ad7565b60405180910390fd5b600181148061032d5750600281145b61036c576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161036390610b3f565b60405180910390fd5b6001810361039257600160025f8282546103869190610b8a565b925050819055506103ac565b600160035f8282546103a49190610b8a565b925050819055505b60405180604001604052806001151581526020018281525060045f3373ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f820151815f015f6101000a81548160ff021916908315150217905550602082015181600101559050507fd0e6c39f2e086dc49f1524b47725526a56945cd1ff661f37976f1725a1e56986338260405161045c929190610bbd565b60405180910390a150565b60015481565b6005602052805f5260405f205f915054906101000a900460ff1681565b5f8060015442116104d0576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016104c790610c2e565b60405180910390fd5b600254600354915091509091565b60035481565b5f8054906101000a900473ffffffffffffffffffffffffffffffffffffffff1681565b6004602052805f5260405f205f91509050805f015f9054906101000a900460ff16908060010154905082565b60025481565b5f8054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff163373ffffffffffffffffffffffffffffffffffffffff16146105c6576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016105bd90610cbc565b60405180910390fd5b5f5b815181101561064d57600160055f8484815181106105e9576105e8610cda565b5b602002602001015173ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff1681526020019081526020015f205f6101000a81548160ff02191690831515021790555080806001019150506105c8565b5050565b5f604051905090565b5f80fd5b5f80fd5b5f819050919050565b61067481610662565b811461067e575f80fd5b50565b5f8135905061068f8161066b565b92915050565b5f602082840312156106aa576106a961065a565b5b5f6106b784828501610681565b91505092915050565b6106c981610662565b82525050565b5f6020820190506106e25f8301846106c0565b92915050565b5f73ffffffffffffffffffffffffffffffffffffffff82169050919050565b5f610711826106e8565b9050919050565b61072181610707565b811461072b575f80fd5b50565b5f8135905061073c81610718565b92915050565b5f602082840312156107575761075661065a565b5b5f6107648482850161072e565b91505092915050565b5f8115159050919050565b6107818161076d565b82525050565b5f60208201905061079a5f830184610778565b92915050565b5f6040820190506107b35f8301856106c0565b6107c060208301846106c0565b9392505050565b6107d081610707565b82525050565b5f6020820190506107e95f8301846107c7565b92915050565b5f6040820190506108025f830185610778565b61080f60208301846106c0565b9392505050565b5f80fd5b5f601f19601f8301169050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52604160045260245ffd5b6108608261081a565b810181811067ffffffffffffffff8211171561087f5761087e61082a565b5b80604052505050565b5f610891610651565b905061089d8282610857565b919050565b5f67ffffffffffffffff8211156108bc576108bb61082a565b5b602082029050602081019050919050565b5f80fd5b5f6108e36108de846108a2565b610888565b90508083825260208201905060208402830185811115610906576109056108cd565b5b835b8181101561092f578061091b888261072e565b845260208401935050602081019050610908565b5050509392505050565b5f82601f83011261094d5761094c610816565b5b813561095d8482602086016108d1565b91505092915050565b5f6020828403121561097b5761097a61065a565b5b5f82013567ffffffffffffffff8111156109985761099761065e565b5b6109a484828501610939565b91505092915050565b5f82825260208201905092915050565b7f57616c6c6574206973206e6f7420656c696769626c6520746f20766f74652e005f82015250565b5f6109f1601f836109ad565b91506109fc826109bd565b602082019050919050565b5f6020820190508181035f830152610a1e816109e5565b9050919050565b7f566f74696e672068617320656e6465642e0000000000000000000000000000005f82015250565b5f610a596011836109ad565b9150610a6482610a25565b602082019050919050565b5f6020820190508181035f830152610a8681610a4d565b9050919050565b7f596f75206861766520616c726561647920766f7465642e0000000000000000005f82015250565b5f610ac16017836109ad565b9150610acc82610a8d565b602082019050919050565b5f6020820190508181035f830152610aee81610ab5565b9050919050565b7f496e76616c69642063616e6469646174652e00000000000000000000000000005f82015250565b5f610b296012836109ad565b9150610b3482610af5565b602082019050919050565b5f6020820190508181035f830152610b5681610b1d565b9050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52601160045260245ffd5b5f610b9482610662565b9150610b9f83610662565b9250828201905080821115610bb757610bb6610b5d565b5b92915050565b5f604082019050610bd05f8301856107c7565b610bdd60208301846106c0565b9392505050565b7f566f74696e67206973207374696c6c206f6e676f696e672e00000000000000005f82015250565b5f610c186018836109ad565b9150610c2382610be4565b602082019050919050565b5f6020820190508181035f830152610c4581610c0c565b9050919050565b7f4f6e6c79206f7267616e697a65722063616e20706572666f726d2074686973205f8201527f616374696f6e2e00000000000000000000000000000000000000000000000000602082015250565b5f610ca66027836109ad565b9150610cb182610c4c565b604082019050919050565b5f6020820190508181035f830152610cd381610c9a565b9050919050565b7f4e487b71000000000000000000000000000000000000000000000000000000005f52603260045260245ffdfea26469706673582212200026c591be793b2f85175dbb48748981c93383a9c0876445a3a2a558bf6981d564736f6c634300081a0033'; // Aquí va el bytecode de tu contrato



  useEffect(() => {
    const connectMetaMask = async () => {
      if (window.ethereum) {
        const newProvider = new ethers.providers.Web3Provider(window.ethereum);
        const newSigner = await newProvider.getSigner();
        setProvider(newProvider);
        setSigner(newSigner);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'MetaMask no está instalada',
          text: 'Por favor, instálala para continuar.',
        });
      }
    };
    connectMetaMask();
  }, []);

  const handleCandidateChange = (index, field, value) => {
    const updatedCandidates = [...candidates];
    updatedCandidates[index][field] = value;
    setCandidates(updatedCandidates);
  };

 const uploadCandidateImages = async () => {
  
    const imagePaths = [];
    for (const candidate of candidates) {
      if (candidate.file) {

        const { data, error } = await supabase.storage
          .from('candidate-images')
          .upload(
            `${electionName}_${candidate.name}_${Date.now()}.${candidate.file.type.split('/')[1] }`,
            candidate.file
          );

        if (error) {
          throw new Error(`Error al subir la imagen de ${candidate.name}: ${error.message}`);
        }
      
        const publicUrl = `https://qffvvyndbacuwztewffj.supabase.co/storage/v1/object/public/candidate-images/${data.path}`;

        imagePaths.push(publicUrl); // Guardar la URL pública

      } else {
        throw new Error(`No se seleccionó una imagen para ${candidate.name}`);
      }
      
    }
    
    return imagePaths; 
};

  

  const deployVotingContract = async () => {
    if (!electionName || !votingDuration || isNaN(votingDuration)) {
      Swal.fire({
        icon: 'warning',
        title: 'Campos incompletos',
        text: 'Por favor completa todos los campos antes de continuar.',
      });
      return;
    }
  
    setIsDeploying(true);
  
    try {
      const imageUrls = await uploadCandidateImages();
      if (!imageUrls) throw new Error('Error al cargar imágenes de candidatos.');
  
      const contractFactory = new ethers.ContractFactory(contractABI, bytecode, signer);
      const deployedContract = await contractFactory.deploy(votingDuration);
      await deployedContract.deployed();
  
      const contractAddress = deployedContract.address.toLowerCase();
      const walletAddress = await signer.getAddress();
      const userAddressInMinus = walletAddress.toLowerCase();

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
  
  
      // Insertar la elección en la tabla elections
      const { data: electionData, error: electionError } = await supabase
        .from('elections')
        .insert({
          name: electionName,
          owner_id: ownerId, 
          contract: contractAddress,
          initial_date: new Date(),
          expiration_date: new Date(Date.now() + votingDuration * 60 * 1000),
          is_public: isPublic ? 1 : 0, // Guardar como 1 para público, 0 para privado
        })
        .select(); // Obtener los datos de la elección insertada
  
      if (electionError || !electionData || electionData.length === 0) {
        throw new Error('Error al guardar la elección en la base de datos.');
      }
  
      const electionId = electionData[0].id;
  
      // Insertar los candidatos en la tabla candidates
      for (let i = 0; i < candidates.length; i++) {
        const { error: candidateError } = await supabase.from('candidates').insert({
          name: candidates[i].name,
          img_url: imageUrls[i],
          election_id: electionId,
        });
  
        if (candidateError) {
          throw new Error(`Error al guardar el candidato ${candidates[i].name}`);
        }
      }
  
      Swal.fire({ //CREO QUE NUNCA SE VISUALIZA ESTO
        icon: 'success',
        title: 'Votación creada con éxito',
        text: `Dirección del contrato: ******`,
      });
      //history.push('/user/dashboard');
      history.push(`/organizer?electionId=${electionId}`); // Redirigir a la página de votación
      Swal.fire({
        icon: 'success',
        title: 'Votación creada con éxito',
        text: `Dirección del contrato: ******`,
      });
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Error al deployar el contrato',
      });
    } finally {
      setIsDeploying(false);
    }
  };
  

  return (
    <>
      {isDeploying ? (
        <Loader message="Desplegando contrato, por favor espera..." />
      ) : (
        <>
          <div className="contract-deploy-page">
            <div className="deploy-section">
              <Link to="/user/dashboard">
                <button className="back-button"> ← Volver</button>
              </Link>
              <h2 className="deploy-title">Configurar votación</h2>
              <div className="candidate-input">
                <label htmlFor="electionName">Nombre de la elección</label>
                <input
                  type="text"
                  id="electionName"
                  placeholder="Ingrese el nombre de la elección"
                  value={electionName}
                  onChange={(e) => setElectionName(e.target.value)}
                />
                <label htmlFor="votingDuration">Duración de la votación (minutos)</label>
                <input
                  type="text"
                  id="votingDuration"
                  placeholder="Ingrese la duración en minutos"
                  value={votingDuration}
                  onChange={(e) => setVotingDuration(e.target.value)}
                />
                
                {candidates.map((candidate, index) => (
                  <div key={index} className="candidate-group">
                    <label htmlFor={`candidateName${index}`}>
                      Nombre del candidato {index + 1}
                    </label>
                    <input
                      type="text"
                      id={`candidateName${index}`}
                      placeholder={`Ingrese el nombre del candidato ${index + 1}`}
                      value={candidate.name}
                      onChange={(e) => handleCandidateChange(index, 'name', e.target.value)}
                    />
                    <label htmlFor={`candidateImage${index}`}>
                      Imagen del candidato {index + 1}
                    </label>
                    <input
                      type="file"
                      id={`candidateImage${index}`}
                      accept="image/*"
                      onChange={(e) => handleCandidateChange(index, 'file', e.target.files[0])}
                    />
                  </div>
                ))}
              <div style={{ display: "flex", alignItems: "center", gap: "15px", marginTop: "15px" }}>
                <label htmlFor="isPublicToggle" style={{ margin: "0" }}>
                  Tipo de elección:
                </label>
                <button
                  id="isPublicToggle"
                  onClick={() => setIsPublic(!isPublic)}
                  style={{
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    padding: "10px 15px",
                    cursor: "pointer",
                  }}
                >
                  {isPublic ? "Pública" : "Privada"}
                </button>
              </div>
              </div>
              <button onClick={deployVotingContract}>Crear votación</button>
            </div>
          </div>
        </>
      )}
    </>
  );
  }
    
  export default ContractDeploy;