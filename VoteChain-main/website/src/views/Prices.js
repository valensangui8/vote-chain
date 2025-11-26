import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import { supabase } from "../supabaseClient";
import Navbar from "components/Navbars/IndexNavbar.js";
import Footer from "components/Footers/Footer.js";
import AOS from "aos";
import "aos/dist/aos.css";
import "../assets/styles/styleHome.css";
import Swal from "sweetalert2";

const planDetails = {
  Free: {
    features: [
      "Participar en ilimitadas votaciones",
      "Ver resultados de las votaciones participadas",
    ],
  },
  Basic: {
    description: "por votante",
    features: [
      "Una votación",
      "Máximo 15 votantes",
      "Soporte por correo electrónico",
      "Resultados en tiempo real",
    ],
    badge: "Popular",
  },
  Pro: {
    description: "",
    features: [
      "3 votaciones",
      "Hasta 100 votantes",
      "Soporte prioritario",
      "Análisis de resultados",
      "Personalización de la interfaz",
    ],
    badge: "Mejor valor",
  },
  Anual: {
    description: "",
    features: [
      "Votaciones ilimitadas",
      "100 votantes bonificados",
      "0,5 USD por votante extra",
      "Soporte 24/7",
      "API personalizada",
      "Integración con sistemas existentes",
    ],
    badge: "Empresarial",
  },
};

const PricingPage = () => {
  const [plans, setPlans] = useState([]);
  const [userSubscription, setUserSubscription] = useState(null);
  const [signer, setSigner] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 1000 });

    const fetchPlans = async () => {
      const { data, error } = await supabase.from("subscriptions").select("*");
      if (error) {
        console.error("Error al obtener los planes:", error);
      } else {
        // Ordenar los planes después de obtenerlos
        const sortedPlans = data.sort((a, b) => {
          const order = ["Free", "Basic", "Pro", "Anual"];
          return order.indexOf(a.name) - order.indexOf(b.name);
        });
        setPlans(sortedPlans); // Establecer los planes ordenados
      }
    };

    fetchPlans();

    const fetchUserSubscription = async () => {
      if (!signer) {
        console.warn("MetaMask no está conectado. No se puede obtener la suscripción.");
        return;
      }

      try {
        const userAddress = await signer.getAddress();
        const { data, error } = await supabase
          .from("users")
          .select("subscription_id, role_id")
          .eq("wallet", userAddress.toLowerCase())
          .single();

        if (error) {
          console.error("Error al obtener la suscripción del usuario:", error);
        } else {
          setUserSubscription(data);
        }
      } catch (error) {
        console.error("Error al verificar la suscripción del usuario:", error);
      }
    };

    if (signer) {
      fetchUserSubscription();
    }
  }, [signer]);

  const connectMetaMask = async () => {
    if (window.ethereum) {
      try {
        const newProvider = new ethers.providers.Web3Provider(window.ethereum);
        const newSigner = await newProvider.getSigner();
        setSigner(newSigner);
      } catch (error) {
        console.error("Error al obtener el signer de MetaMask:", error);
      }
    } else {
      Swal.fire({
        icon: "error",
        title: "MetaMask no está instalada",
        text: "Por favor, instálala para continuar.",
      });
    }
  };

  useEffect(() => {
    connectMetaMask();
  }, []);

  const handleBuyPlan = async (planId, planPrice) => {
    if (!signer) {
      Swal.fire({
        icon: "warning",
        title: "Conéctate a MetaMask",
        text: "Por favor, conéctate a MetaMask para realizar una compra.",
      });
      return;
    }

    if (userSubscription && userSubscription.subscription_id === planId) {
      Swal.fire({
        icon: "info",
        title: "Ya tienes este plan",
        text: "No puedes comprarlo de nuevo.",
      });
      return;
    }

    if (userSubscription && userSubscription.role_id === 3) {
      Swal.fire({
        icon: "info",
        title: "Rol máximo alcanzado",
        text: "Ya tienes el rol máximo y no puedes comprar más planes.",
      });
      return;
    }

    setLoading(true);

    try {
      const priceInEth = ethers.utils.parseEther(planPrice.toString());

      const tx = await signer.sendTransaction({
        to: "0x5C50ff76248d9d5955FDE837f2924C5E93EA0dB7",
        value: priceInEth,
      });

      await tx.wait();

      const userAddress = await signer.getAddress();
      const { error } = await supabase
        .from("users")
        .update({
          subscription_id: planId,
          role_id: 2,
        })
        .eq("wallet", userAddress.toLowerCase());

      if (error) {
        console.error("Error al actualizar la suscripción y el rol:", error);
        Swal.fire({
          icon: "error",
          title: "Error al procesar la compra",
          text: "Intenta nuevamente.",
        });
      } else {
        Swal.fire({
          icon: "success",
          title: "Compra realizada con éxito!",
          text: "Tu suscripción ha sido actualizada.",
        });
      }
    } catch (error) {
      console.error("Error al realizar el pago:", error);
      Swal.fire({
        icon: "error",
        title: "Error al realizar el pago",
        text: "Intenta nuevamente.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar transparent />
      <main className="bg-morado-negro text-blanco min-h-screen">
        <section className="relative py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16" data-aos="fade-down">
              <h1 className="text-5xl font-bold mb-4 text-blanco">
                Nuestros Paquetes de Precios
              </h1>
              <p className="text-xl text-gris-claro max-w-2xl mx-auto">
                Elija el paquete que mejor se adapte a sus necesidades de votación y lleve la democracia al siguiente nivel.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              {plans.length > 0 ? (
                plans.map((plan, index) => {
                  const details = planDetails[plan.name] || {};

                  return (
                    <div
                      key={index}
                      className="w-full md:w-96 bg-morado-oscuro border border-morado-claro rounded-lg shadow-lg overflow-hidden mt-10"
                    >
                      <div className="p-6">
                        <div className="text-center mb-4 mt-4">
                          <h2 className="text-2xl font-bold text-blanco">
                            {plan.name}
                            {details.badge && (
                              <span className="ml-2 px-2 py-1 text-xs font-semibold text-blanco bg-morado-vivido rounded-full">
                                {details.badge}
                              </span>
                            )}
                          </h2>
                        </div>
                        <div className="text-center mb-6">
                          <span className="text-4xl font-bold text-blanco">
                            {plan.price} USD
                          </span>
                          <span className="text-gris-claro"> {details.description}</span>
                        </div>
                        <ul className="space-y-2 mb-6 text-gris-claro">
                          {details.features &&
                            details.features.map((feature, fIndex) => (
                              <li key={fIndex} className="flex items-center">
                                <svg
                                  className="w-5 h-5 text-green-400 mr-2 ml-2"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                                <span>{feature}</span>
                              </li>
                            ))}
                        </ul>
                        {plan.name !== "Free" && (
                          <button
                            onClick={() => handleBuyPlan(plan.id, plan.price)}
                            className={`w-full ${
                              signer
                                ? "bg-morado-vivido hover:bg-morado-claro"
                                : "bg-gray-500 cursor-not-allowed"
                            } text-blanco font-bold py-2 px-4 rounded transition duration-300`}
                            disabled={!signer || loading}
                          >
                            {loading
                              ? "Procesando..."
                              : signer
                              ? "Comprar Plan"
                              : "Conéctate para comprar"}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-center text-blanco">Cargando planes...</p>
              )}
            </div>
          </div>
        </section>
        <section className="py-20 bg-gris-oscuro">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8 text-blanco" data-aos="fade-up">
              ¿Necesita más información?
            </h2>
            <p
              className="text-xl text-gris-claro mb-8 max-w-2xl mx-auto"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Contáctenos para obtener más detalles sobre nuestros paquetes o para discutir soluciones personalizadas que se adapten a sus necesidades específicas.
            </p>
            <button
              className="bg-morado-vivido hover:bg-morado-claro text-blanco font-bold py-3 px-8 rounded text-lg transition duration-300"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              Contactar Ahora
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default PricingPage;
