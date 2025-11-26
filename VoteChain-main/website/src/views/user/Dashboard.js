import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
// components
import { ethers } from "ethers";
import UserElections from "components/Cards/UserElections";
import HeaderStats from "components/Headers/HeaderStats";
import AuthNavbar from "components/Navbars/AuthNavbar.js";
import FooterSmall from "components/Footers/FooterSmall";
import { checkUserRole } from '../../utils/roleUtils.js';
import { useHistory } from "react-router-dom";

export default function Dashboard() {
  const [signer, setSigner] = useState(null);
  const [isOrganizer, setIsOrganizer] = useState(false); // Estado para saber si es organizador

  useEffect(() => {
    const connectMetaMask = async () => {
      if (window.ethereum) {
        try {
          const newProvider = new ethers.providers.Web3Provider(window.ethereum);
          const newSigner = await newProvider.getSigner();
          setSigner(newSigner);

          // Verificar si el usuario es organizador
          const allowedRoles = [2, 3]; // Roles de organizadores
          const hasPermission = await checkUserRole(newSigner, allowedRoles);
          setIsOrganizer(hasPermission);
        } catch (error) {
          console.error("Error al obtener el signer de MetaMask:", error);
        }
      } else {
        alert("MetaMask no está instalada. Por favor, instálala para continuar.");
      }
    };

    connectMetaMask();
  }, []);

  const handleVoteClick = () => {
    if (!signer) {
      Swal.fire({
        icon: "warning",
        title: "Conecta tu wallet",
        text: "Por favor conecta tu wallet para continuar.",
      });
      return;
    }

    // Redirigir directamente a userElections
    window.location.href = '/userElections';
  };

  const handleShowActiveElections = () => {
    window.location.href = '/ActiveElections'; // Redirigir a la página de votaciones activas
  };

  return (
    <>
      <div className="relative min-h-screen bg-gris-oscuro pb-32">
        <AuthNavbar />
        <HeaderStats />
        <div className="px-4 md:px-10 mx-auto w-full -m-24">
          <div className="flex flex-wrap">
            <div className="w-full  mb-12 xl:mb-0 px-4">
              <UserElections />
            </div>
          </div>

          {/* Alineación de los botones */}
          <div className="flex justify-between mt-10 items-center max-w-lg mx-auto space-x-4">
            <button
              onClick={handleVoteClick}
              className="connected-button bg-morado-claro font-bold py-2 px-4 rounded"
            >
              Ir a votar
            </button>

            {isOrganizer && (
              <>
                <button
                  onClick={() => window.location.href = '/contract-deploy'}
                  className="connected-button bg-morado-claro font-bold py-2 px-4 rounded"
                >
                  Crear una votación
                </button>

                <button
                  onClick={handleShowActiveElections}
                  className="connected-button bg-morado-claro font-bold py-2 px-4 rounded"
                >
                  Ver mis votaciones activas
                </button>
              </>
            )}
          </div>
        </div>
        <FooterSmall absolute />
      </div>
    </>
  );
}
