import React, { useState } from "react";
import { navbarLinks } from "../data/data";
import { CiSearch } from "react-icons/ci";
import { ImBooks } from "react-icons/im";
import { MdMenu } from "react-icons/md";
import { PiShoppingCartLight } from "react-icons/pi";
import MenuResponsivo from "./MenuResponsivo";
import bannerImg from "../assets/cursos.jpeg";

const Navbar = () => {
  const [abierto, setAbierto] = useState(false);

  return (
    <>
      <nav className="w-full py-4 px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="flex justify-between items-center w-full gap-4">
          {
            //Sección de Logo
            <div className="text-2xl flex items-center gap-2 font-bold">
              <ImBooks className="text-black" />
              <p className="text-black">EL SITIO DE BARG</p>
              <p className="text-secondary">CURSOS</p>
            </div>
          }
          {
            //Sección de Menú
            <div className="hidden md:block">
              <ul className="flex items-center gap-7 text-gray-600">
                {navbarLinks.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.url}
                      className="inline-block py-1 px-3 hover:text-primary transition-colors"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          }
          {
            //Sección de Íconos
            <div className="flex items-center gap-4">
              <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
                <CiSearch />
              </button>
              <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
                <PiShoppingCartLight />
              </button>
              <button className="hover:bg-primary font-semibold rounded-md text-white bg-secondary px-6 py-2 duration-300 hidden md:block">
                Ingresar
              </button>
            </div>
          }
          {
            //Sección de Móvil
            <div className="md:hidden">
              <MdMenu
                onClick={() => setAbierto(!abierto)}
                className="text-4xl cursor-pointer"
              />
            </div>
          }
        </div>
      </nav>
      <MenuResponsivo open={abierto} navbarLinks={navbarLinks} />
      {
        //Banner de Bienvenida
        <div
          className="relative w-full h-[500px] cursor-pointer overflow-hidden"
          style={{
            backgroundImage: `url(${bannerImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.querySelector(".capa-oscura").style.opacity = "0";
            e.currentTarget
              .querySelectorAll(".texto-hover")
              .forEach((el) => (el.style.opacity = "0"));
          }}
          onMouseLeave={(e) => {
            e.currentTarget.querySelector(".capa-oscura").style.opacity = "1";
            e.currentTarget
              .querySelectorAll(".texto-hover")
              .forEach((el) => (el.style.opacity = "1"));
          }}
        >
          <div className="capa-oscura absolute inset-0 bg-black bg-opacity-60 transition-all duration-700 z-10"></div>
          <div className="absolute inset-0 flex items-center justify-center z-20">
            <div className="text-center text-white px-4 max-w-4xl">
              <h1 className="texto-hover text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg transition-all duration-700">
                Bienvenido a El Sitio de BARG
              </h1>
              <p className="texto-hover text-xl md:text-2xl mb-8 drop-shadow-lg transition-all duration-700">
                Descubre cursos diseñados para impulsar tu aprendizaje y
                desarrollo profesional
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <button className="bg-primary hover:bg-secondary text-white font-semibold px-8 py-3 rounded-md duration-300 shadow-lg">
                  Ver Cursos
                </button>
                <button className="bg-transparent border-2 border-white hover:bg-white hover:text-primary text-white font-semibold px-8 py-3 rounded-md duration-300 shadow-lg">
                  Más Información
                </button>
              </div>
            </div>
          </div>
        </div>
      }
      {
        //Sección de Características
        <div className="w-full py-16 px-4 sm:px-6 md:px-8 lg:px-12 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-4">
              ¿Por qué elegir nuestros cursos?
            </h2>
            <p className="text-xl text-gray-600 text-center mb-12">
              Aprende con los mejores recursos y metodologías
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center group">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary bg-opacity-10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <svg
                    className="w-10 h-10 text-primary group-hover:text-white transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Contenido de Calidad
                </h3>
                <p className="text-gray-600">
                  Material actualizado y verificado por expertos
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center group">
                <div className="w-20 h-20 mx-auto mb-4 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
                  <svg
                    className="w-10 h-10 text-secondary group-hover:text-white transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Aprende a tu Ritmo
                </h3>
                <p className="text-gray-600">
                  Acceso 24/7 desde cualquier dispositivo
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center group">
                <div className="w-20 h-20 mx-auto mb-4 bg-primary bg-opacity-10 rounded-full flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <svg
                    className="w-10 h-10 text-primary group-hover:text-white transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Certificación</h3>
                <p className="text-gray-600">
                  Obtén certificados al completar tus cursos
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 text-center group">
                <div className="w-20 h-20 mx-auto mb-4 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
                  <svg
                    className="w-10 h-10 text-secondary group-hover:text-white transition-colors duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Comunidad Activa</h3>
                <p className="text-gray-600">
                  Conéctate con otros estudiantes y mentores
                </p>
              </div>
            </div>
          </div>
        </div>
      }
    </>
  );
};

export default Navbar;
