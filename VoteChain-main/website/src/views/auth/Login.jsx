import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './login.css';
import { createNewUser } from "../../utils/NewUser"; 
import '../../assets/styles/backgroundStyle.css';
import TutorialContainer from '../../components/TutorialContainer'; // Componente para el tutorial

const Login = () => {
  const [account, setAccount] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [showTutorial, setShowTutorial] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000 });

    if (window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
    }

    return () => {
      if (window.ethereum) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, []);

  async function handleAccountsChanged(accounts) {
    if (accounts.length > 0) {
      const lowerCaseAccounts = accounts.map(account => account.toLowerCase());
      setAccount(lowerCaseAccounts[0]);
      setIsConnected(true);
      showConnectedPopup(lowerCaseAccounts[0]);
    } else {
      setIsConnected(false);
      setAccount(null);
    }
  }

  async function connectToMetamask() {
    if (window.ethereum) {
      try {
        await window.ethereum.request({ method: 'eth_requestAccounts' });
        const accounts = await window.ethereum.request({ method: 'eth_accounts' });
        const lowerCaseAccounts = accounts.map(account => account.toLowerCase());

        if (lowerCaseAccounts.length > 0) {
          const address = lowerCaseAccounts[0];
          console.log("Metamask connected: " + address);
          setAccount(address);
          setIsConnected(true);

          await createNewUser(address); 
          localStorage.setItem('firstLogin', 'true');
          showConnectedPopup(address);
        } else {
          console.error("No accounts found.");
        }
      } catch (err) {
        console.error("Error connecting to Metamask:", err);
      }
    } else {
      console.error("MetaMask no está instalado.");
    }
  }

  const showConnectedPopup = (address) => {
    Swal.fire({
      title: "You're connected",
      html: `<strong>Metamask Account:</strong> ${address}`, // Aquí usamos `html` para aplicar negrita
      icon: 'success',
      confirmButtonText: 'Continue',
      customClass: {
        confirmButton: 'connected-button',
      },
      backdrop: 'rgb(69, 13, 106)',
      willClose: () => {
        window.location.href = '/user/dashboard';
      },
    });
  };

  return (
    <div className="moving-background">
      {!isConnected && !showTutorial ? (
        <div className="login-container" data-aos="zoom-in">
          <div className="login-card">
            <div className="login-header">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/MetaMask_Fox.svg/640px-MetaMask_Fox.svg.png"
                alt="MetaMask Logo"
                className="login-logo"
              />
              <h1 className="login-title">Welcome to Votechain!</h1>
            </div>
            <div className="button-container">
              <button
                onClick={connectToMetamask}
                className="login-button"
              >
                Login with MetaMask
              </button>
            </div>
            <a 
              href="#"
              onClick={() => setShowTutorial(true)}
              className="tutorial-link"
            >
              No tengo una cuenta de MetaMask
            </a>
          </div>
        </div>
      ) : null}

      {showTutorial && (
        <TutorialContainer onClose={() => setShowTutorial(false)} />
      )}
    </div>
  );
};

export default Login;