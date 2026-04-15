import Menu from '../ui/Menu'
import Hero from '../components/Hero'
import AboutMe from '../components/AboutMe'
import Projects from '../components/Projects'
import MyStack from '../components/MyStack'

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Header */}
      <Menu />

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <AboutMe />

      {/* Projects Section */}
      <Projects />

      {/* Tech Stack Section */}
      <MyStack />

      <footer className="mt-10 text-center">
        <p> 2026 © Jesús Alarcón Maldonado </p>
      </footer>
    </div>
  )
}

export default Home