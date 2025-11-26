// TutorialContainer.js
import React from 'react';
import '../assets/styles/tutorialContainer.css';
import TutorialVideo from '../assets/TutorialMetamask.mp4';

const TutorialContainer = ({ onClose }) => {
  return (
    <div className="tutorial-container">
      {/* Sidebar Section */}
      <div className="tutorial-sidebar">
        <h2>Instrucciones para instalar MetaMask en Google Chrome</h2>
        <ol className="step-list">
          <li>Abre el navegador Google Chrome.</li>
          <li>Ve a la <a href="https://chrome.google.com/webstore" target="_blank" rel="noopener noreferrer">Chrome Web Store</a>.</li>
          <li>En el buscador, escribe "MetaMask" y presiona Enter.</li>
          <li>Haz clic en el resultado "MetaMask" de la lista de extensiones.</li>
          <li>Presiona el botón "Agregar a Chrome".</li>
          <li>Confirma la instalación haciendo clic en "Agregar extensión".</li>
          <li>Una vez instalada, haz clic en el icono de MetaMask en la barra de herramientas para abrirla.</li>
          <li>Sigue las instrucciones para crear tu cuenta o recuperar una existente.</li>
        </ol>
      </div>

      {/* Tutorial Section */}
      <div className="tutorial-content">
        <h2 className="tutorial-title">Cómo crear tu cuenta de MetaMask</h2>
        <p>MetaMask es una billetera digital que te permite conectarte con aplicaciones basadas en blockchain. Para crear una cuenta de MetaMask, sigue estos pasos:</p>
        <ul>
          <li>1. Descarga la extensión de MetaMask en tu navegador o la app en tu teléfono.</li>
          <li>2. Sigue las instrucciones para crear una nueva billetera y guardar tu frase secreta de recuperación.</li>
          <li>3. Una vez creada la cuenta, vuelve aquí y conéctate con MetaMask.</li>
        </ul>

        <h3 className="tutorial-subtitle">¿Qué es Sepolia ETH?</h3>
        <p>Sepolia es una red de prueba de Ethereum que usamos en VoteChain. Permite realizar transacciones sin gastar dinero real. Solo necesitas obtener Sepolia ETH en un faucet para poder operar aquí.</p>

        {/* Video Section */}
        <video className="tutorial-video" controls>
          <source src={TutorialVideo} type="video/mp4" />
          Tu navegador no soporta la reproducción de video.
        </video>

        <button className="close-tutorial-button" onClick={onClose}>Entendido, vamos a conectar MetaMask</button>
      </div>
    </div>
 
  );
};

export default TutorialContainer;

