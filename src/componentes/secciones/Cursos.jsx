import { 
  FaReact, 
  FaNodeJs, 
  FaDatabase 
} from "react-icons/fa";
import { 
  SiTailwindcss, 
  SiFramer 
} from "react-icons/si";
import { 
  MdDeveloperMode 
} from "react-icons/md";

const Cursos = () => {
  const cursosData = [
    {
      id: 1,
      titulo: "React Avanzado",
      descripcion: "Domina React con hooks, context y patrones avanzados",
      nivel: "Avanzado",
      duracion: "40 horas",
      precio: "$99",
      icono: FaReact,
      colorIcono: "text-blue-500",
    },
    {
      id: 2,
      titulo: "Tailwind CSS Pro",
      descripcion: "Crea interfaces modernas con Tailwind CSS",
      nivel: "Intermedio",
      duracion: "25 horas",
      precio: "$79",
      icono: SiTailwindcss,
      colorIcono: "text-cyan-500",
    },
    {
      id: 3,
      titulo: "Framer Motion",
      descripcion: "Animaciones profesionales para React",
      nivel: "Intermedio",
      duracion: "20 horas",
      precio: "$69",
      icono: SiFramer,
      colorIcono: "text-pink-500",
    },
    {
      id: 4,
      titulo: "Node.js Backend",
      descripcion: "Desarrolla APIs robustas con Node.js y Express",
      nivel: "Intermedio",
      duracion: "45 horas",
      precio: "$109",
      icono: FaNodeJs,
      colorIcono: "text-green-600",
    },
    {
      id: 5,
      titulo: "MongoDB Database",
      descripcion: "Bases de datos NoSQL desde cero hasta experto",
      nivel: "Principiante",
      duracion: "30 horas",
      precio: "$89",
      icono: FaDatabase,
      colorIcono: "text-green-700",
    },
    {
      id: 6,
      titulo: "Full Stack MERN",
      descripcion: "Stack completo: MongoDB, Express, React y Node",
      nivel: "Avanzado",
      duracion: "60 horas",
      precio: "$149",
      icono: MdDeveloperMode,
      colorIcono: "text-purple-600",
    },
  ];

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 text-gray-800">
            Nuestros <span className="text-primary">Cursos</span>
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explora nuestra colección de cursos diseñados para llevar tus
            habilidades al siguiente nivel
          </p>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button className="px-6 py-2 bg-primary text-white rounded-full hover:bg-secondary transition-colors duration-300">
            Todos
          </button>
          <button className="px-6 py-2 bg-white text-gray-700 rounded-full hover:bg-primary hover:text-white transition-colors duration-300 shadow-md">
            Principiante
          </button>
          <button className="px-6 py-2 bg-white text-gray-700 rounded-full hover:bg-primary hover:text-white transition-colors duration-300 shadow-md">
            Intermedio
          </button>
          <button className="px-6 py-2 bg-white text-gray-700 rounded-full hover:bg-primary hover:text-white transition-colors duration-300 shadow-md">
            Avanzado
          </button>
        </div>

        {/* Grid de Cursos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cursosData.map((curso) => {
            const IconoComponente = curso.icono;
            return (
              <div
                key={curso.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group"
              >
                <div className="bg-gradient-to-br from-primary to-secondary p-12 text-center flex items-center justify-center">
                  <IconoComponente 
                    className={`text-8xl text-white group-hover:scale-110 transition-transform duration-300`}
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-3">
                    <span className="px-3 py-1 bg-primary bg-opacity-10 text-primary text-sm rounded-full font-semibold">
                      {curso.nivel}
                    </span>
                    <span className="text-2xl font-bold text-secondary">
                      {curso.precio}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2 text-gray-800 group-hover:text-primary transition-colors">
                    {curso.titulo}
                  </h3>
                  <p className="text-gray-600 mb-4">{curso.descripcion}</p>
                  <div className="flex items-center text-sm text-gray-500 mb-4">
                    <svg
                      className="w-5 h-5 mr-2"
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
                    {curso.duracion}
                  </div>
                  <button className="w-full bg-primary hover:bg-secondary text-white font-semibold py-3 rounded-lg transition-colors duration-300">
                    Ver Detalles
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default Cursos;