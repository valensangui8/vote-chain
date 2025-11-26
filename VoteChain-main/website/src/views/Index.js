/*eslint-disable*/
import React, { useEffect } from "react";
import { Link } from "react-router-dom";

import IndexNavbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
import "../assets/styles/styleHome.css";

import AOS from 'aos'; // Importa AOS
import 'aos/dist/aos.css'; // Importa los estilos de AOS

export default function Index() {

  useEffect(() => {
    AOS.init({ duration: 1000 }); // Inicializa AOS con una duración de 1000 ms para las animaciones
    
  }, []);


  return (
    <>
      <IndexNavbar fixed />
      <section className="header relative pt-16 items-center flex h-screen max-h-860-px mb-0">
        <div className="absolute top-0 left-0 w-full h-full bg-center bg-cover bg-no-repeat" 
            style={{ backgroundImage: "url('https://images6.alphacoders.com/123/1239288.png')" }}>
          <span id="blackOverlay" className="w-full h-full absolute opacity-50 bg-black"></span>
        </div>
        <div className="container relative mx-auto items-center flex flex-wrap">
          <div className="w-full md:w-8/12 lg:w-6/12 xl:w-6/12 px-4">
            <div className="pt-32 sm:pt-0 text-white">
              <h2 className="font-semibold text-4xl text-blanco" data-aos="fade-down">
                VOTECHAIN
              </h2>
              <p className="mt-4 text-lg leading-relaxed" data-aos="fade-right">
                VoteChain es un sistema de votación basado en blockchain que garantiza la integridad del proceso electoral.
              </p>
              <p className="mt-2 text-lg leading-relaxed" data-aos="fade-right">
                Participa en una nueva era de votación segura y transparente, donde cada voto cuenta y es inmutable.
              </p>
              <div className="mt-12" data-aos="fade-up">
                <a
                  href="/login" 
                  className="get-started text font-bold px-6 py-4 rounded outline-none focus:outline-none mr-1 mb-1 bg-morado-vivido active:bg-morado-medio uppercase text-sm shadow hover:shadow-lg ease-linear transition-all duration-150"
                >
                  Login
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-0 md:mt-0 pb-40 relative bg-gris-oscuro">
        <div
          className="-mt-20 top-0 bottom-auto left-0 right-0 w-full absolute h-20"
          style={{ transform: "translateZ(0)" }}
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
           
          </svg>
        </div>
        <div className="container mx-auto">
          <div className="flex flex-wrap items-center">
            <div className="w-10/12 md:w-6/12 lg:w-4/12 px-12 md:px-4 mr-auto ml-auto -mt-16">
              <div className="relative flex flex-col min-w-0 break-words w-full mb-6 shadow-lg rounded-lg bg-morado-oscuro">
                <img data-aos="zoom-in"
                  alt="..."
                  src="https://image.lexica.art/full_webp/7f6a9a3b-807f-4b07-a5dd-5eb417d1011e"
                  className="w-full align-middle rounded-t-lg"
                />
                <blockquote className="relative p-8 mb-4">
                  <svg
                    preserveAspectRatio="none"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 583 95"
                    className="absolute left-0 w-full block h-95-px -top-94-px"
                  >
                    <polygon
                      points="-30,95 583,95 583,65"
                      className="text-morado-medio fill-current"
                    ></polygon>
                  </svg>
                  <h4 className="text-xl font-bold text-white" data-aos="fade-up">
                    Seguridad & Transparencia
                  </h4>
                  <p className="text-md font-light mt-2 text-white" data-aos="fade-up">
                  Nuestro sistema de votación basado en blockchain te permite emitir tu voto con total seguridad y confianza, sin importar dónde te encuentres. Participa en elecciones con la tranquilidad de saber que tu voto será registrado de manera transparente y sin manipulación.
                  </p>
                </blockquote>
              </div>
            </div>

            <div className="w-full md:w-6/12 px-4">
              <div className="flex flex-wrap">
                <div className="w-full md:w-6/12 px-4">
                  <div className="relative flex flex-col mt-4" data-aos="flip-left">
                    <div className="px-4 py-5 flex-auto text-center">
                      <div className="text-morado-claro p-3 inline-flex items-center justify-center w-16 h-16 mb-3 shadow-lg rounded-full bg-gris-oscuro mx-auto">
                        <i className="fas fa-shield-alt text-2xl"></i>
                      </div>
                      <h6 className="text-xl mb-1 font-semibold text-morado-vivido" >
                      Cifrado extremo-extremo
                      </h6>
                      <p className="mb-4 text-white" >
                      Sus votos están encriptados desde el momento en que los emite hasta que se registran en la cadena de bloques.
                      </p>
                    </div>
                  </div>
                  <div className="relative flex flex-col min-w-0 mt-6" data-aos="flip-right">
                    <div className="px-4 py-5 flex-auto text-center">
                      <div className="text-morado-claro p-3 inline-flex items-center justify-center w-16 h-16 mb-3 shadow-lg rounded-full bg-gris-oscuro mx-auto">
                        <i className="fas fa-network-wired text-2xl"></i>
                      </div>
                      <h6 className="text-xl mb-1 font-semibold text-morado-vivido" > Red descentralizada </h6>
                      <p className="mb-4 text-white" > Nuestro sistema de votación está impulsado por una red descentralizada de nodos, lo que garantiza que no haya ningún punto único de falla.</p>
                    </div>
                  </div>
                </div>
                <div className="w-full md:w-6/12 px-4" data-aos="flip-right">
                  <div className="relative flex flex-col min-w-0 mt-4">
                    <div className="px-4 py-5 flex-auto text-center">
                      <div className="text-morado-claro p-3 inline-flex items-center justify-center w-16 h-16 mb-3 shadow-lg rounded-full bg-gris-oscuro mx-auto">
                        <i className="fas fa-eye text-2xl"></i>
                      </div>
                      <h6 className="text-xl mb-1 font-semibold text-morado-vivido"> Auditoría transparente </h6>
                      <p className="mb-4 text-white"> Cada voto se registra en la cadena de bloques, lo que permite una transparencia y una auditoría totales.</p>
                    </div>
                  </div>
                  <div className="relative flex flex-col min-w-0 mt-6" data-aos="flip-left">
                    <div className="px-4 py-5 flex-auto text-center">
                      <div className="text-morado-claro p-3 inline-flex items-center justify-center w-16 h-16 mb-3 shadow-lg rounded-full bg-gris-oscuro mx-auto">
                        <i className="fas fa-file-alt text-2xl"></i>
                      </div>
                      <h6 className="text-xl mb-1 font-semibold text-morado-vivido" >
                        Votación Fácil y Segura
                      </h6>
                      <p className="mb-4 text-white" >
                      Nuestra plataforma de votación blockchain ofrece un proceso ágil y confiable, asegurando transparencia y facilidad para todos los votantes.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="justify-center text-center flex flex-wrap mt-24">
          <div className="w-full md:w-6/12 px-12 md:px-4">
            <h2 className="font-semibold text-4xl text-morado-claro" data-aos="flip-up">Casos de Exito</h2>
            <p className="text-xl leading-relaxed mt-4 mb-4 text-white" data-aos="flip-up">
            Nuestro sistema de votación en blockchain ya está siendo utilizado en diversas aplicaciones. Mira cómo ha transformado la manera en que votamos, asegurando resultados confiables y sin manipulación.
            </p>
          </div>
        </div>
      </section>

      <section className="block relative z-1 bg-gris-oscuro">
        <div className="container mx-auto">
          <div className="justify-center flex flex-wrap">
            <div className="w-full lg:w-12/12 px-4 -mt-24">
              <div className="flex flex-wrap">
                <div className="w-full lg:w-4/12 px-4">
                  <h5 className="text-xl font-semibold pb-4 text-center text-morado-claro" data-aos="slide-up"> Votaciones Completadas </h5>
                  <p className="text-center text-lg leading-relaxed mt-4 mb-4 text-white" data-aos="slide-up">Más de 150,000 votos registrados en elecciones seguras y transparentes a través de nuestra plataforma de blockchain. Cada voto cuenta y es almacenado de manera inmutable. </p>
                </div>

                <div className="w-full lg:w-4/12 px-4">
                  <h5 className="text-xl font-semibold pb-4 text-center text-morado-claro" data-aos="slide-up"> Participación Ciudadana </h5>
                  <p className="text-center text-lg leading-relaxed mt-4 mb-4 text-white" data-aos="slide-up"> Más de 20 países han adoptado nuestra tecnología para garantizar elecciones limpias y justas, con una participación ciudadana que ha incrementado un 30%. </p>
                </div>

                <div className="w-full lg:w-4/12 px-4">
                  <h5 className="text-xl font-semibold pb-4 text-center text-morado-claro" data-aos="slide-up"> Tasas de Verificación </h5>
                  <p className="text-center text-lg leading-relaxed mt-4 mb-4 text-white" data-aos="slide-up"> El 100% de los votos emitidos han sido verificados en tiempo real, garantizando la transparencia y confiabilidad en los resultados electorales. </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <div className="relative w-full overflow-hidden leading-none z-10 bg-gris-oscuro pt-24">
      <div className="py-16"></div>
      <div className="m-0 p-0" data-aos="zoom-in" data-aos-duration="700">
        <svg
          className="absolute bottom-0 left-0 w-full h-32 text-morado-oscuro z-0"
          viewBox="0 0 1440 320"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillOpacity="1"
            d="M0,160L40,186.7C80,213,160,267,240,256C320,245,400,171,480,160C560,149,640,203,720,229.3C800,256,880,256,960,240C1040,224,1120,192,1200,160C1280,128,1360,96,1400,80L1440,64L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"
          />
        </svg>
        </div>
      </div>

      <Footer />
    </>
  );
}
