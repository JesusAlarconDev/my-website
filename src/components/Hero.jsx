import downloadIcon from '../assets/file-circle-check-solid-full.svg'
import emailIcon from '../assets/envelope-regular-full.svg'
import linkeddinIcon from '../assets/linkedin-brands-solid-full.svg'
import githubIcon from '../assets/github-brands-solid-full.svg'

const Hero = () => {
    return (
      <section id="home" className="pt-16 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-6xl mt-20 md:mt-0 font-bold text-white mb-6">
              Hola, soy <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">Jesús Alarcón</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-blue-300 mb-8">
              Ingeniero en Informática | Frontend Developer
            </h2>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Apasionado desarrollador frontend especializado en React.js y el ecosistema MERN. 
              Me gusta encontrar soluciones creativas a los problemas. 
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
              <a 
                href="https://www.linkedin.com/in/jes%C3%BAs-manuel-alarc%C3%B3n-maldonado-46b39b360/" 
                target="_blank"
                className="border-1 border-white text-white px-8 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 backdrop-blur-sm hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-cyan-500/20 hover:border-blue-300 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 font-semibold"
              >
                <img src={linkeddinIcon} alt="LinkedIn" className="w-8 h-8" />
                LinkedIn
              </a>
              <a 
                href="https://github.com/JesusAlarconDev" 
                target="_blank"
                className="border-1 border-white text-white px-8 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 backdrop-blur-sm hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-cyan-500/20 hover:border-blue-300 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 font-semibold"
              >
                <img src={githubIcon} alt="GitHub" className="w-8 h-8" />
                GitHub
              </a>
              <a 
                href="mailto:alarconmjesusm@gmail.com" 
                target="_blank"
                className="border-1 border-white text-white px-8 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 backdrop-blur-sm hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-cyan-500/20 hover:border-blue-300 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 font-semibold"
              >
                <img src={emailIcon} alt="Email" className="w-7 h-7" />
                Email
              </a>
              <a 
                href="https://drive.google.com/file/d/19g6lEJxUGyEW4qcJFjSB5XI-tazdM8Xt/view?usp=sharing" 
                target="_blank"
                className="border-1 border-white text-white px-8 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-cyan-500/10 backdrop-blur-sm hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-cyan-500/20 hover:border-blue-300 transition-all duration-300 transform hover:scale-105 flex items-center gap-2 font-semibold"
              >
                <img src={downloadIcon} alt="CV" className="w-7 h-7" />
                Descargar CV
              </a>
            </div>
          </div>
          
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-xl opacity-50 animate-pulse"></div>
              <img 
                src="/img/foto.jpg" 
                alt="Foto" 
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-blue-400/30 shadow-2xl"
                style={{ objectPosition: 'center -15px' }}
              />
            </div>
          </div>
        </div>
      </section>
    )
  }

export default Hero