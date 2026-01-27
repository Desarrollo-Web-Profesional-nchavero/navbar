import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { navbarLinks } from "../data/data";
import { CiSearch } from "react-icons/ci";
import { ImBooks } from "react-icons/im";
import { MdMenu } from "react-icons/md";
import { PiShoppingCartLight } from "react-icons/pi";
import MenuResponsivo from "./MenuResponsivo";

const Navbar = () => {
  const [abierto, setAbierto] = useState(false);
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate("/login");
  };

  return (
    <>
      <nav className="w-full py-4 px-4 sm:px-6 md:px-8 lg:px-12 bg-white shadow-md fixed top-0 left-0 z-50">
        <div className="flex justify-between items-center w-full gap-4">
          {/* Sección de Logo */}
          <Link to="/" className="text-2xl flex items-center gap-2 font-bold">
            <ImBooks className="text-black" />
            <p className="text-black">EL SITIO DE BARG</p>
            <p className="text-secondary">CURSOS</p>
          </Link>

          {/* Sección de Menú */}
          <div className="hidden md:block">
            <ul className="flex items-center gap-7 text-gray-600">
              {navbarLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.url}
                    className="inline-block py-1 px-3 hover:text-primary transition-colors"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sección de Íconos */}
          <div className="flex items-center gap-4">
            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
              <CiSearch />
            </button>
            <button className="text-2xl hover:bg-primary hover:text-white rounded-full p-2 duration-300">
              <PiShoppingCartLight />
            </button>
            <button
              onClick={handleLoginClick}
              className="hover:bg-primary font-semibold rounded-md text-white bg-secondary px-6 py-2 duration-300 hidden md:block"
            >
              Ingresar
            </button>
          </div>

          {/* Sección de Móvil */}
          <div className="md:hidden">
            <MdMenu
              onClick={() => setAbierto(!abierto)}
              className="text-4xl cursor-pointer"
            />
          </div>
        </div>
      </nav>
      <MenuResponsivo open={abierto} setAbierto={setAbierto} navbarLinks={navbarLinks} />
    </>
  );
};

export default Navbar;