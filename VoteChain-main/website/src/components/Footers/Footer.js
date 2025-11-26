import React from "react";

export default function Footer() {
  return (
    <>
      <footer className="relative bg-morado-negro pt-8 pb-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap text-center lg:text-left">
            <div className="w-full lg:w-6/12 px-4">
              <h4 className="text-blanco text-3xl font-semibold">Sigamos en contacto!</h4>
              <h5 className="text-lg mt-0 mb-2 text-blanco">
                Encontranos en todas las plataformas como @VoteChain
              </h5>
              <div className="mt-6 lg:mb-0 mb-6 flex">
                <button
                  className="bg-white text-lightBlue-400 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2"
                  type="button"
                >
                  <i className="fab fa-twitter text-2xl"></i>
                </button>
                <button
                  className="bg-white text-lightBlue-600 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2"
                  type="button"
                >
                  <i className="fab fa-facebook-square text-2xl"></i>
                </button>
                <button
                  className="bg-white text-pink-400 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2"
                  type="button"
                >
                  <i className="fab fa-dribbble text-2xl"></i>
                </button>
                <button
                  className="bg-white text-blueGray-800 shadow-lg font-normal h-10 w-10 flex items-center justify-center align-center rounded-full outline-none focus:outline-none mr-2"
                  type="button"
                >
                  <i className="fab fa-github text-2xl"></i>
                </button>
              </div>
            </div>
            <div className="w-full lg:w-6/12 px-4">
              <div className="flex flex-wrap items-top mb-6">
                
                <div className="w-full lg:w-4/12 px-4 ml-auto">
                  <span className="block uppercase text-blanco text-sm font-semibold mb-2">
                    Otros Recursos
                  </span>
                  <ul className="list-unstyled">
                    <li>
                    </li>
                    <li>
                      <a
                        className="text-blanco hover:text-gris-medio font-semibold block pb-2 text-sm"

                      >
                        Terminos & Condiciones
                      </a>
                    </li>
                    <li>
                      <a
                        className="text-blanco hover:text-gris-medio font-semibold block pb-2 text-sm"

                      >
                        Politica de Privacidad
                      </a>
                    </li>
                    <li>
                      <a
                        className="text-blanco hover:text-gris-medio font-semibold block pb-2 text-sm"

                      >
                        Contactarnos
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <hr className="my-6 border-blancoueGray-300" />
          <div className="flex flex-wrap items-center md:justify-between justify-center">
            <div className="w-full md:w-4/12 px-4 mx-auto text-center">
              <div className="text-sm text-blanco font-semibold py-1">
                Copyright © {new Date().getFullYear()} by Group 11
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
