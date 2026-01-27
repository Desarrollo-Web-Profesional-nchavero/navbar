const Policies = () => {
  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-16 max-w-4xl">
        <h1 className="text-5xl font-bold mb-8 text-center">
          Políticas y <span className="text-primary">Términos</span>
        </h1>
        <div className="w-24 h-1 bg-secondary mx-auto mb-12"></div>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 space-y-8">
          {/* Políticas de Privacidad */}
          <section>
            <h2 className="text-3xl font-bold mb-4 text-primary">
              Política de Privacidad
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                En BARG Cursos, nos tomamos muy en serio la privacidad de
                nuestros usuarios. Esta política describe cómo recopilamos,
                usamos y protegemos su información personal.
              </p>
              <h3 className="text-xl font-semibold mt-6 mb-2">
                Información que Recopilamos
              </h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Datos de registro (nombre, email, contraseña)</li>
                <li>Información de perfil y preferencias educativas</li>
                <li>Historial de cursos y progreso de aprendizaje</li>
                <li>Datos de pago y facturación</li>
              </ul>
              <h3 className="text-xl font-semibold mt-6 mb-2">
                Uso de la Información
              </h3>
              <p>
                Utilizamos su información para proporcionar y mejorar nuestros
                servicios, personalizar su experiencia de aprendizaje, procesar
                pagos y comunicarnos con usted sobre actualizaciones y ofertas
                relevantes.
              </p>
            </div>
          </section>

          <div className="border-t border-gray-200 my-8"></div>

          {/* Términos y Condiciones */}
          <section>
            <h2 className="text-3xl font-bold mb-4 text-secondary">
              Términos y Condiciones
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Al acceder y utilizar BARG Cursos, usted acepta cumplir con los
                siguientes términos y condiciones.
              </p>
              <h3 className="text-xl font-semibold mt-6 mb-2">
                Uso del Servicio
              </h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>
                  El contenido es solo para uso personal y educativo
                </li>
                <li>
                  No está permitida la distribución no autorizada de material
                </li>
                <li>
                  Usted es responsable de mantener la confidencialidad de su
                  cuenta
                </li>
              </ul>
              <h3 className="text-xl font-semibold mt-6 mb-2">
                Política de Reembolso
              </h3>
              <p>
                Ofrecemos reembolsos completos dentro de los primeros 30 días
                de la compra si no está satisfecho con el curso. Después de
                este período, no se procesarán reembolsos.
              </p>
            </div>
          </section>

          <div className="border-t border-gray-200 my-8"></div>

          {/* Cookies */}
          <section>
            <h2 className="text-3xl font-bold mb-4 text-primary">
              Política de Cookies
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Utilizamos cookies y tecnologías similares para mejorar su
                experiencia en nuestro sitio web, analizar el tráfico y
                personalizar el contenido.
              </p>
              <p>
                Puede configurar su navegador para rechazar cookies, pero esto
                puede afectar la funcionalidad del sitio.
              </p>
            </div>
          </section>

          <div className="mt-12 p-6 bg-gray-100 rounded-lg">
            <p className="text-sm text-gray-600 text-center">
              Última actualización: Enero 2026
              <br />
              Si tiene preguntas sobre estas políticas, contáctenos en{" "}
              <a
                href="mailto:soporte@bargcursos.com"
                className="text-primary hover:text-secondary font-semibold"
              >
                soporte@bargcursos.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Policies;