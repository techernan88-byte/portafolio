const habilidades = [
  'React', 'Node.js', 'TypeScript', 'JavaScript',
  'CSS', 'HTML', 'Git', 'PostgreSQL', 'Express',
]

const chipColor: Record<string, string> = {
  React: 'bg-[#26260f] text-limon',
  'Node.js': 'bg-[#0f241c] text-menta',
  TypeScript: 'bg-[#0f1f2b] text-cielo',
  JavaScript: 'bg-[#26260f] text-limon',
  CSS: 'bg-[#2a1710] text-coral',
  HTML: 'bg-[#2a1710] text-coral',
  Git: 'bg-[#1c1630] text-morado',
  PostgreSQL: 'bg-[#0f241c] text-menta',
  Express: 'bg-[#0f1f2b] text-cielo',
}

function Habilidades() {
  return (
    <section id="habilidades" className="diagonal -mt-11 bg-claro pb-20 pt-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-10 flex items-center gap-4">
          <h2 className="text-2xl font-semibold text-texto">Habilidades</h2>
          <span className="h-px flex-1 bg-borde"></span>
        </div>

        <div className="flex flex-wrap gap-3">
          {habilidades.map((h) => (
            <span
              key={h}
              className={`rounded-full px-4 py-2 text-sm font-medium ${chipColor[h] ?? 'bg-superficie text-suave'}`}
            >
              {h}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Habilidades