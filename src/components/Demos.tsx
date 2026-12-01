import TarjetaProyecto, { type Proyecto } from './TarjetaProyecto'

const demos: Proyecto[] = [
  {
    nombre: 'XenonBytes',
    descripcion: 'App full stack de demostración: integración con la API de Anthropic (IA) sobre una base de datos de prueba, con autenticación.',
    tecnologias: ['React', 'TypeScript', 'Node.js', 'API Anthropic'],
    url: 'https://xenonbyte.duckdns.org/',
    repo: 'https://github.com/techernan88-byte/xenonbytes-frontend',
    demoUser: 'prueba@gmail.com',
    demoPass: 'P4r$&#ub/4va4',
  },
  {
    nombre: 'ToolsDev',
    descripcion: 'App en React con IA para repasar y recordar temas de estudio.',
    tecnologias: ['React', 'TypeScript', 'Vite'],
    url: 'https://toolsdev-xi.vercel.app/',
    repo: 'https://github.com/techernan88-byte/toolsdev',
  },
]

function Demos() {
  return (
    <section id="demos" className="diagonal -mt-11 bg-fondo pb-20 pt-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-3 flex items-center gap-4">
          <h2 className="font-display text-xl uppercase leading-[1.05] text-texto md:text-6xl">
          <span className="bg-lima px-2 text-fondo">Demos</span>
          </h2>
          <span className="h-px flex-1 bg-borde"></span>
        </div>
        <p className="mb-10 max-w-md text-sm text-suave">
          Proyectos personales con código abierto. ¡Pruébalos en vivo!
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          {demos.map((p) => (
            <TarjetaProyecto key={p.nombre} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Demos