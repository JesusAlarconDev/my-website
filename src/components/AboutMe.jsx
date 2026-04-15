const AboutMe = () => {
  return (
    <section id="about" className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Sobre <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Mí</span>
          </h2>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold text-blue-300 mb-4">Mi Historia</h3>
                <p className="text-gray-300 leading-relaxed mb-6">
                  Soy un joven programador con conocimientos en React.js y su ecosistema, orientado a un cargo como Junior Frontend Engineer/Developer. 
                  Me considero una persona enfocada, proactiva, con habilidades de liderazgo, autonomía y adaptabilidad.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Me gusta conseguir soluciones creativas para los problemas. Soy muy trabajador, responsable, y resiliente, y 
                  busco un rol donde pueda seguir creciendo y con un equipo que no le tenga miedo a los retos.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-blue-300 mb-4">My Story</h3>
                <p className="text-gray-300 leading-relaxed">
                  I am a Software Engineer and Developer specialized in React.js and the MERN stack. I am currently seeking opportunities as a
                  Junior Frontend Engineer. I consider myself a proactive, fast-learning, and resilient professional.
                </p>
                <p className="text-gray-300 leading-relaxed mt-4">
                  I thrive in challenging environments and I am looking for a team where I can contribute with my technical skills 
                  while continuing to grow professionally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}

export default AboutMe;