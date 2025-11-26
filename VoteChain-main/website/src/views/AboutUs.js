import React, { useEffect } from "react";
import Navbar from "components/Navbars/IndexNavbar.js";
import './../assets/styles/backgroundStyle.css';
import Footer from "../components/Footers/Footer";

import AOS from 'aos'; // Importa AOS
import 'aos/dist/aos.css'; // Importa los estilos de AOS

export default function AboutUs() {

    useEffect(() => {
        AOS.init({ duration: 1000 }); // Inicializa AOS con una duración de 1000 ms para las animaciones
        
      }, []);

    return (
        <>
            <Navbar transparent />
            <main className="profile-page moving-background">
                <section className="relative block" style={{ height: "500px" }}>
                    <div
                        className="absolute top-0 w-full h-full bg-center bg-cover"
                        style={{
                            backgroundImage:
                                "url('https://www.lakeshore.ca/en/resources/Twitter-Banner.jpg')",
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
                            <div className="px-6">
                                <div className="text-center mt-12">
                                    <h3 className="text-4xl font-semibold leading-normal mb-2 text-gray-800 mb-2" data-aos="fade-down">
                                        Sobre Nosotros
                                    </h3>
                                    <div className="text-sm leading-normal mt-0 mb-2 text-gray-500 font-bold uppercase" data-aos="fade-down">
                                        <i className="fas fa-map-marker-alt mr-2 text-lg text-gray-500"></i>{" "}
                                        San Martín 2020, Buenos Aires, Argentina
                                    </div>
                                    <div className="mb-2 text-gray-700 mt-10" data-aos="fade-right">
                                        <i className="fas fa-briefcase mr-2 text-lg text-gray-500"></i>
                                        VoteChain es una iniciativa desarrollada por estudiantes del Instituto Tecnológico de Buenos Aires (ITBA) con el objetivo de transformar la manera en la que se realizan votaciones en empresas, instituciones y organizaciones. Utilizando tecnología blockchain, buscamos brindar una solución transparente, segura y eficiente que garantice la confianza en cada proceso electoral.
                                    </div>
                                    <div className="mb-2 text-gray-700" data-aos="fade-left">
                                        <i className="fas fa-university mr-2 text-lg text-gray-500"></i>
                                        Nacimos de la necesidad de repensar los sistemas tradicionales de votación. Como estudiantes apasionados por la innovación tecnológica y conscientes de los desafíos actuales de seguridad y transparencia, decidimos crear VoteChain.
                                        Nuestra misión es revolucionar los procesos electorales, permitiendo a las organizaciones adoptar un sistema moderno basado en blockchain, donde cada voto cuenta, es anónimo e inmutable. Creemos que la tecnología debe estar al servicio de la democracia y la toma de decisiones equitativas.
                                    </div>
                                </div>
                                <div className="mt-10 py-10 border-t border-gray-300 text-center">
                                    <div className="flex flex-wrap justify-center">
                                        <div className="w-full lg:w-10/12 px-4" data-aos="fade-up">
                                            <p className="mb-4 text-lg leading-relaxed text-gray-800">
                                            <i>Redefiniendo la confianza en cada voto, porque la democracia del mañana se construye con la tecnología de hoy.</i>
                                            </p>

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