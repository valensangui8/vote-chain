import React from 'react';
import '../assets/styles/Loader.css'; // Asegúrate de crear este archivo para los estilos

const Loader = ({ message }) => { // Acepta el prop 'message'
    return (
      <div className="loader-overlay">
        <div className="loader-container">
          <div className="loader-bar"></div>
          <p>{message}</p> {/* Mostrar el mensaje personalizado */}
        </div>
      </div>
    );
  };
export default Loader;
