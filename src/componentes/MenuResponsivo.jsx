import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

const MenuResponsivo = ({ open, setAbierto, navbarLinks }) => {
  const navigate = useNavigate();

  const animacion = {
    initial: { opacity: 0, y: -100 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -100 },
    transition: { duration: 0.3 },
  };

  const handleClick = (url) => {
    setAbierto(false);
    navigate(url);
  };

  return (
    <AnimatePresence mode="wait">
      {open && (
        <motion.div
          {...animacion}
          className="fixed top-20 left-0 w-full h-screen z-40 bg-black bg-opacity-50"
          onClick={() => setAbierto(false)}
        >
          <div 
            className="text-xl font-semibold uppercase bg-primary text-white rounded-b-md py-7 m-6"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="flex flex-col justify-center items-center gap-10">
              {navbarLinks.map((item) => (
                <li key={item.id}>
                  <button 
                    onClick={() => handleClick(item.url)}
                    className="hover:text-secondary transition-colors"
                  >
                    {item.title}
                  </button>
                </li>
              ))}
              <li>
                <button 
                  onClick={() => handleClick("/login")}
                  className="hover:text-secondary transition-colors"
                >
                  Ingresar
                </button>
              </li>
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default MenuResponsivo;