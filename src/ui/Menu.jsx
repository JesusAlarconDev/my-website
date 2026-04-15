import linkeddinIcon from '../assets/linkedin-brands-solid-full.svg'
import githubIcon from '../assets/github-brands-solid-full.svg'

const Menu = () => {
  return (
    <header className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-blue-500/20">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">JAdev</span>
          </div>
          
          <div className="hidden md:block">
            <ul className="flex space-x-8">
              <li><a href="#home" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">Inicio</a></li>
              <li><a href="#about" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">Sobre mí</a></li>
              <li><a href="#projects" className="text-gray-300 hover:text-blue-400 transition-colors duration-300">Proyectos</a></li>
            </ul>
          </div>
          
          <div className="flex space-x-4">
            <a href="https://www.linkedin.com/in/jes%C3%BAs-manuel-alarc%C3%B3n-maldonado-46b39b360/" target="_blank" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
              <img src={linkeddinIcon} alt="LinkedIn" className="w-10 h-10 filter brightness-0 invert" />
            </a>
            <a href="https://github.com/JesusAlarconDev" target="_blank" className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
              <img src={githubIcon} alt="GitHub" className="w-10 h-10 filter brightness-0 invert" />
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Menu