function Hero() {
  return (
    <section id="inicio" className="dots mx-auto max-w-6xl px-5 py-16">
      <div className="grid items-center gap-10 md:grid-cols-2">

        <div>
          <span className="bisel-sm mb-5 inline-flex items-center gap-2 border border-borde bg-superficie px-3 py-1.5 text-xs uppercase tracking-wider text-suave">
            <span className="h-2 w-2 rounded-full bg-menta"></span>
            Disponible para proyectos
          </span>

          <h1 className="font-display text-5xl uppercase leading-[1.2] text-texto md:text-6xl">
            Analista de <span className="bg-menta px-2 text-fondo">Sistemas</span><br />
            Construyo <span className="bg-menta px-2 text-fondo">back-end.</span><br />
            Diseño <span className="bg-limon px-2 text-fondo">DB</span>
          </h1>

          <p className="mt-6 max-w-sm font-mono text-sm leading-relaxed text-suave">
            Analista de sistemas enfocado en back-end y bases de datos.
          </p>

          <div className="mt-7 flex items-center gap-4">
            <a href="#proyectos" className="bisel-sm bg-limon px-5 py-2.5 font-medium text-fondo">
              Ver proyectos
            </a>
            <a href="#" aria-label="GitHub" className="text-suave transition hover:text-texto">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0024 12.5C24 5.87 18.63.5 12 .5z"/></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="text-suave transition hover:text-texto">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 110-4.14 2.07 2.07 0 010 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>
            </a>
          </div>
        </div>

        <div className="bisel bg-borde p-[1.5px]">
          <div className="bisel bg-[#0b130d]">
            <div className="flex gap-1 px-4 pt-3">
              <span className="rounded-t bg-superficie px-3 py-1.5 text-xs text-texto">about.json</span>
              <span className="px-3 py-1.5 text-xs text-suave">stack.ts</span>
            </div>
            <pre className="px-5 pb-5 font-mono text-sm leading-7 text-suave">
{`{\n  `}<span className="text-menta">name</span>{`: `}<span className="text-lima">"Angel Alfonso "</span>{`,\n  `}<span className="text-menta">role</span>{`: `}<span className="text-lima">"Full Stack"</span>{`,\n  `}<span className="text-menta">techs</span>{`: [\n    `}<span className="text-lima">"React"</span>{`,\n    `}<span className="text-lima">"Node.js"</span>{`,\n    `}<span className="text-lima">"TypeScript"</span>{`,\n    `}<span className="text-lima">"PHP"</span>{`,\n    `}<span className="text-lima">"PostgreSQL"</span>{`\n  ]\n}`}
            </pre>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero