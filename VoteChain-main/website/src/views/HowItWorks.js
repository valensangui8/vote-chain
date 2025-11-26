import Navbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
import React, { useEffect } from "react";
import './../assets/styles/backgroundStyle.css';

import AOS from 'aos'; // Importa AOS
import 'aos/dist/aos.css'; // Importa los estilos de AOS

export default function HowItWorks() {

  useEffect(() => {
    AOS.init({ duration: 1000 }); // Inicializa AOS con una duración de 1000 ms para las animaciones
    
  }, []);

  return (
      <>
        <Navbar transparent />
        <main className="profile-page moving-background">
          <section className="relative block" style={{  height: "500px" }}>
            <div
                className="absolute top-0 w-full h-full bg-center bg-cover"
                style={{
                  backgroundImage:
                      "url('https://plus.unsplash.com/premium_photo-1681400678259-255b10890b08?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YmxvY2tjaGFpbnxlbnwwfHwwfHx8MA%3D%3D')",
                }}
            >
            <span
                id="blackOverlay"
                className="w-full h-full absolute opacity-50 bg-black"
            ></span>
            </div>
            <div
                className="top-auto bottom-0 left-0 right-0 w-full absolute pointer-events-none overflow-hidden"
                style={{ height: "70px" }}
            >
              <svg
                  className="absolute bottom-0 overflow-hidden"
                  xmlns="http://www.w3.org/2000/svg"
                  preserveAspectRatio="none"
                  version="1.1"
                  viewBox="0 0 2560 100"
                  x="0"
                  y="0"
              >
                <polygon
                    className="text-gray-300 fill-current"
                    points="2560 0 2560 100 0 100"
                ></polygon>
              </svg>
            </div>
          </section>
          <section className="relative py-16 bg-gray-300">
            <div className="container mx-auto px-4">
              <div className="relative flex flex-col min-w-0 break-words bg-white w-full mb-6 shadow-xl rounded-lg -mt-64">
                <div className="px-6 bg-blueGray-100">
                  <div className="text-center mt-12" data-aos="fade-down">
                    <h3 className="text-4xl font-semibold leading-normal mb-2 text-gray-800 mb-2">
                      Cómo funciona la votación en blockchain
                    </h3>
                    <p className="text-lg text-gray-500 mt-2 max-w-md mx-auto">
                      Entiende el proceso paso a paso para participar en elecciones seguras y transparentes usando esta tecnología.
                    </p>
                  </div>
                  <div className="mt-10 py-8 border-t border-gray-300 text-center">
                    <div className="flex flex-wrap justify-center">
                      <div className="w-full lg:w-9/12 px-4">
                        <div className="space-y-6 mt-10">
                          <div className="flex items-start gap-4">
                            <div
                                data-aos="fade-right"
                                className="bg-primary rounded-full w-12 h-12 flex items-center justify-center text-primary-foreground">
                              <i className="fas fa-user text-4xl" style={{ marginLeft: '-100px', marginTop: '60px' }}></i>
                            </div>
                            <div className="max-w-lg">
                              <h3 className="font-bold text-xl" data-aos="fade-right">Regístrate para votar</h3>
                              <p className="text-gray-500 text-lg" data-aos="fade-left">
                                Verifica tu identidad y regístrate en la plataforma de votación segura basada en blockchain, asegurando que solo los votantes autorizados puedan participar. Si tienes dudas, revisa la sección de preguntas frecuentes para obtener más detalles sobre el proceso y sus beneficios.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4" >
                            <div className="bg-primary rounded-full w-10 h-10 flex items-center justify-center text-primary-foreground" data-aos="fade-right">
                              <i className="fas fa-list text-2xl w-12 h-12 py-6" style={{ marginLeft: '-100px', marginTop: '100px' }}></i>
                            </div>
                            <div className="max-w-lg">
                              <h3 className="font-bold text-xl mt-10" data-aos="fade-right">Revisa los candidatos</h3>
                              <p className="text-gray-500 text-lg" data-aos="fade-left">
                                Investiga a los candidatos y sus propuestas para tomar una decisión informada. Puedes ver sus perfiles en nuestra plataforma o acceder a videos y debates en línea. También ofrecemos un resumen detallado de sus propuestas.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4">
                            <div className="bg-primary rounded-full w-10 h-10 flex items-center justify-center text-primary-foreground" data-aos="fade-right">
                              <i className="fas fa-vote-yea text-2xl w-12 h-12 py-6" style={{ marginLeft: '-100px', marginTop: '100px' }}></i>
                            </div>
                            <div className="max-w-lg">
                              <h3 className="font-bold text-xl mt-10" data-aos="fade-right">Emite tu voto de forma segura y anónima</h3>
                              <p className="text-gray-500 text-lg" data-aos="fade-left">
                                Vota desde cualquier lugar de manera rápida y segura, con la certeza de que tu voto será almacenado de forma inalterable en la blockchain, protegiendo su integridad y confidencialidad.
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-4">
                            <div className="bg-primary rounded-full w-10 h-10 flex items-center justify-center text-primary-foreground" data-aos="fade-right">
                              <i className="fas fa-check-circle text-2xl w-12 h-12 py-10" style={{ marginLeft: '-100px', marginTop: '100px' }}></i>
                            </div>
                            <div className="max-w-lg">
                              <h3 className="font-bold text-xl mt-10" data-aos="fade-right">Verifica tu voto</h3>
                              <p className="text-gray-500 text-lg mb-12" data-aos="fade-left">
                                Confirma que tu voto ha sido registrado correctamente en la blockchain. Puedes verificar que tu voto ha sido contado sin revelar tu identidad, garantizando total transparencia en el proceso electoral.
                              </p>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </>
  );
}

