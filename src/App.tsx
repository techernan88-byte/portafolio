import Nav from './components/Nav'
import Hero from './components/Hero'
import Proyectos from './components/Proyectos'
import Demos from './components/Demos'
import Habilidades from './components/Habilidades'
import Contacto from './components/Contacto'

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <Proyectos />
      <Demos/>
      <Habilidades />
      <Contacto/>
       <footer className="bg-fondo py-8 text-center text-sm text-suave">
        © 2026 Angel Alfonso Hernández González — Hecho con React y Tailwind
      </footer>
    </>
  )
}

export default App