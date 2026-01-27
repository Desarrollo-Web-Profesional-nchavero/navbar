const About = () => {
  return (
    <div className="pt-20 min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4 text-gray-800">
            Sobre <span className="text-primary">Nosotros</span>
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Somos una plataforma educativa comprometida con tu crecimiento profesional
          </p>
        </div>

        {/* Contenido Principal */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-gray-800">
              Nuestra Misión
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              En BARG Cursos, nos dedicamos a proporcionar educación de calidad
              accesible para todos. Creemos que el aprendizaje continuo es la
              clave para el éxito personal y profesional.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nuestros cursos están diseñados por expertos de la industria y
              actualizados constantemente para reflejar las últimas tendencias
              y tecnologías del mercado.
            </p>
          </div>
          <div className="bg-primary bg-opacity-10 rounded-2xl p-8 shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">
                  1
                </div>
                <p className="text-lg">Más de 10,000 estudiantes activos</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-secondary text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">
                  2
                </div>
                <p className="text-lg">50+ cursos especializados</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-primary text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold">
                  3
                </div>
                <p className="text-lg">95% de satisfacción estudiantil</p>
              </div>
            </div>
          </div>
        </div>

        {/* Valores */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h3 className="text-3xl font-semibold text-center mb-12 text-gray-800">
            Nuestros Valores
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-2">Innovación</h4>
              <p className="text-gray-600">
                Constantemente actualizamos nuestro contenido con las últimas
                tendencias
              </p>
            </div>
            <div className="text-center">
              <div className="bg-secondary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-secondary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-2">Pasión</h4>
              <p className="text-gray-600">
                Amamos lo que hacemos y se nota en cada curso que creamos
              </p>
            </div>
            <div className="text-center">
              <div className="bg-primary bg-opacity-10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-10 h-10 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h4 className="text-xl font-semibold mb-2">Calidad</h4>
              <p className="text-gray-600">
                Nos comprometemos con la excelencia en cada detalle
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default About;