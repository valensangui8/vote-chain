import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { linkEmailToWallet } from '../../layouts/linkMail.js';
import Swal from "sweetalert2";
import { ethers } from "ethers";
import { supabase } from '../../supabaseClient.js';
import logo from "../../assets/img/votechainLogo.png";

export default function Navbar() {
  const [emailLinked, setEmailLinked] = useState(false);
  const [email, setEmail] = useState('');
  const [signer, setSigner] = useState(null);

  useEffect(() => {
    const connectMetaMask = async () => {
      if (window.ethereum) {
        const newProvider = new ethers.providers.Web3Provider(window.ethereum);
        const newSigner = await newProvider.getSigner();
        setSigner(newSigner);

        const walletAddress = await newSigner.getAddress();
        checkEmailLinked(walletAddress);
      } else {
        alert("MetaMask no está instalada. Por favor, instálala para continuar.");
      }
    };

    connectMetaMask();
  }, []);

  const checkEmailLinked = async (walletAddress) => {
    const lowerCaseWalletAddress = walletAddress.toLowerCase();
    const { data, error } = await supabase
      .from('users')
      .select('mail')
      .eq('wallet', lowerCaseWalletAddress)
      .single();

    if (error) {
      console.error('Error al verificar el correo electrónico:', error);
    } else if (data && data.mail) {
      setEmailLinked(true);
      setEmail(data.mail);
    } else {
      promptForEmail(walletAddress);
    }
  };

  const promptForEmail = async (walletAddress) => {
    let emailInput;
    do {
      const { value } = await Swal.fire({
        title: 'Introduce tu correo electrónico:',
        input: 'email',
        inputPlaceholder: 'Introduce tu correo electrónico',
        showCancelButton: false,
        iconHtml: '<i class="fas fa-envelope"></i>',
        customClass: {
          icon: 'no-border'
         },
        confirmButtonText: 'Asociar Email',
        inputValidator: (value) => {
          if (!value) {
            return '¡Necesitas introducir un correo electrónico!';
          }
        }
      });
      emailInput = value;
    } while (!emailInput); // Repite hasta que se ingrese un correo válido

    const success = await linkEmailToWallet(walletAddress, emailInput);
    if (success) {
      setEmailLinked(true);
      setEmail(emailInput);
    }
  };

  const showEmail = () => {
    Swal.fire({
      title: 'Correo Electrónico Asociado:',
      text: email || 'No hay correo asociado',
      icon: 'info'
    });
  };

  return (
    <>
      <nav className="top-0 fixed z-50 w-full flex flex-wrap items-center justify-between px-2 py-3 navbar-expand-lg bg-morado-negro shadow">
        <div className="container px-4 mx-auto flex flex-wrap items-center justify-between text-blanco">
          <div className="w-full relative flex justify-between lg:w-auto lg:static lg:block lg:justify-start">
            <Link to="/user/dashboard" className="flex items-center">
              <img src={logo} alt="VoteChain Logo" className="mr-2 h-10 w-6" />
              <span className="pl-2 font-bold uppercase leading-relaxed text-white">VoteChain</span>
            </Link>
          </div>
          <div className="flex-grow flex justify-end"> {/* Cambiado aquí para alinear a la derecha */}
            <ul className="flex flex-col lg:flex-row list-none lg:ml-auto">
              <li className="flex items-center">
                <button
                  onClick={emailLinked ? showEmail : () => promptForEmail(signer.getAddress())}
                  className="bg-morado-vivido text-white active:bg-lightBlue-600 text-xs font-bold uppercase px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-2" // Espaciado agregado
                  type="button"
                >
                  <i className="fas fa-envelope mr-2"></i> 
                  {emailLinked ? "Mail Asociado" : "Asociar Email"}
                </button>
              </li>
              <li className="flex items-center">
                <Link to="/pricesLogged">
                  <button className="bg-morado-vivido text-white active:bg-lightBlue-600 text-xs font-bold uppercase px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-2">
                    <i className="fas fa-tags mr-2"></i> Precios
                  </button>
                </Link>
              </li>
              <li className="flex items-center">
                <Link to="/u">
                  <button className="bg-morado-vivido text-white active:bg-lightBlue-600 text-xs font-bold uppercase px-4 py-2 rounded shadow hover:shadow-lg outline-none focus:outline-none">
                    <i className="fas fa-sign-out-alt mr-2"></i> Logout
                  </button>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
