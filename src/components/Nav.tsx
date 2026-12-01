function Nav() {
  return (
    <nav className="sticky top-0 z-50 px-5 py-4">
      <div className="bisel bg-borde p-[1.5px] mx-auto max-w-6xl">
        <div className="bisel bg-superficie flex items-center justify-between px-5 py-3">
          <a href="#inicio" className="text-lg font-semibold text-texto">
            ANGEL ALFONSO HERNÁNDEZ GONZÁLEZ<span className="text-limon">.</span>
          </a>
          <div className="flex items-center gap-5 text-sm text-suave">
            <a href="#inicio" className="text-limon">Inicio</a>
            <a href="#proyectos" className="transition hover:text-texto">Proyectos</a>
            <a href="#demos" className="transition hover:text-texto">Demos</a>
            <a
              href="#contacto"
              className="bisel-sm bg-limon px-4 py-2 font-medium text-fondo"
            >
              Contáctame
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Nav