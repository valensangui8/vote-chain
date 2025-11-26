import React from "react";

export default function FooterSmall(props) {
  return (
    <>
      <footer
        className={
          (props.absolute
            ? "absolute w-full bottom-0 bg-morado-negro"
            : "relative") + " pb-6"
        }
      >
        <div className="container mx-auto px-4">
        <span className="block mb-4 bg-morado-negro w-full"></span>


          <div className="flex flex-wrap items-center md:justify-between justify-center">
            <div className="w-full md:w-4/12 px-4">
              <div className="text-sm text-blanco font-semibold py-1 text-center md:text-left">
                Copyright © {new Date().getFullYear()}{" "}
                <a
                  
                  className="text-blanco text-sm font-semibold py-1"
                >
                  Group 11
                </a>
              </div>
            </div>
            <div className="w-full md:w-8/12 px-4">
              <ul className="flex flex-wrap list-none md:justify-end  justify-center">
                <li>
                  <a

                    className="text-blanco hover:text-blueGray-500 text-sm font-semibold block py-1 px-3"
                  >
                    Sobre nosotros
                  </a>
                </li>
                <li>
                  <a
                    className="text-blanco hover:text-blueGray-500 text-sm font-semibold block py-1 px-3"
                  >
                    Terminos & Condiciones
                  </a>
                </li>
                <li>
                  <a
                    className="text-blanco hover:text-blueGray-500 text-sm font-semibold block py-1 px-3"
                  >
                    Contactarnos
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
