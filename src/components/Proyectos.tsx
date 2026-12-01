import TarjetaProyecto, { type Proyecto } from './TarjetaProyecto'

const proyectos: Proyecto[] = [
  {
    nombre: 'Citas de Consulta AGN',
    descripcion: 'Sistema web para agendar citas de consulta de acervos del Archivo General de la Nación.',
    tecnologias: ['PHP', 'JavaScript', 'MySQL'],
    url: 'https://citas-consulta.agn.gob.mx/',
  },
  {
    nombre: 'Reservaciones Educativas AGN',
    descripcion: 'Sistema de reservaciones para actividades y visitas educativas del AGN.',
    tecnologias: ['TypeScript','React', 'MySQL'],
    url: 'https://reservacioneseducativas.agn.gob.mx/',
  },
  {
    nombre: 'Registro Nacional de Archivos',
    descripcion: 'Plataforma pública de consulta del Registro Nacional de Archivos.',
    tecnologias: ['PHP', 'JavaScript', 'MySQL'],
    url: 'https://registronacional.archivos.gob.mx/vista/registrogeneral.php',
  },
  {
    nombre: 'Repositorio AGN',
    descripcion: 'Repositorio digital para la difusión y consulta de documentos del acervo.',
    tecnologias: ['TypeScript','React', 'PostgreSQL'],
    url: 'https://repositorio.agn.gob.mx/',
  },
  {
    nombre: 'Intranet AGN',
    descripcion: 'Portal interno para la gestión y comunicación del personal del AGN.',
    tecnologias: ['TypeScript','React', 'MySQL','NodeJS'],
    interno: true,
  },
  {
    nombre: 'Préstamo y Devolución Documental',
    descripcion: 'Sistema interno para el control de préstamo y devolución de documentos del acervo.',
    tecnologias: ['TypeScript','React', 'PostgreSQL'],
    interno: true,
  },
]

function Proyectos() {
  return (
    <section id="proyectos" className="diagonal -mt-11 bg-claro pb-20 pt-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-10 flex items-center gap-4">
          <h2 className="font-display text-xl uppercase leading-[1.05] text-texto md:text-6xl">
          <span className="bg-menta px-2 text-fondo">Proyectos</span>
          </h2>
          <span className="h-px flex-1 bg-borde"></span>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {proyectos.map((p) => (
            <TarjetaProyecto key={p.nombre} p={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Proyectos