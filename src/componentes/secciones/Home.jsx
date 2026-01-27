import bannerImg from "../../assets/cursos.jpeg";
const Home = () => {
  return (
    <section
      id="/"
      className="h-screen flex items-center justify-center bg-gray-50"
    >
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
    </section>
  );
};
export default Home;
