
export type Proyecto = {
  nombre: string
  descripcion: string
  tecnologias: string[]
  url?: string
  repo?: string
  interno?: boolean
  demoUser?: string
  demoPass?: string
}

const chipColor: Record<string, string> = {
  React: 'bg-[#26260f] text-limon',
  'Node.js': 'bg-[#0f241c] text-menta',
  TypeScript: 'bg-[#0f1f2b] text-cielo',
  JavaScript: 'bg-[#26260f] text-limon',
  Vite: 'bg-[#1c1630] text-morado',
  'API Anthropic': 'bg-[#2a1710] text-coral',
  PHP: 'bg-[#1c1630] text-morado',
  MySQL: 'bg-[#0f1f2b] text-cielo',
}

function TarjetaProyecto({ p }: { p: Proyecto }) {
  return (
    <article className="bisel bg-superficie p-5 transition-transform duration-200 hover:-translate-y-1">
      <h3 className="text-lg font-medium text-texto">{p.nombre}</h3>
      <p className="mt-2 text-sm text-suave">{p.descripcion}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {p.tecnologias.map((t) => (
          <span
            key={t}
            className={`rounded-full px-2.5 py-1 text-xs font-medium ${chipColor[t] ?? 'bg-fondo text-suave'}`}
          >
            {t}
          </span>
        ))}
      </div>

      {p.demoUser && (
        <div className="bisel-sm mt-4 bg-fondo p-3 text-xs">
          <p className="mb-1 text-suave">Acceso de prueba:</p>
          <p className="font-mono text-texto">Usuario: {p.demoUser}</p>
          <p className="font-mono text-texto">Clave: {p.demoPass}</p>
        </div>
      )}

      <div className="mt-5 flex gap-4 text-sm font-medium">
        {p.url && (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-limon">
            Ver sitio
          </a>
        )}
        {p.repo && (
          <a href={p.repo} target="_blank" rel="noopener noreferrer" className="text-limon">
            Código
          </a>
        )}
        {p.interno && <span className="text-suave">Sistema interno</span>}
      </div>
    </article>
  )
}

export default TarjetaProyecto