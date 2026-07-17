import { profile } from "../data/profile"

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid gap-12 md:grid-cols-2 md:gap-20">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-carbon-400">Sobre mí</p>
          <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-carbon-50 md:text-4xl">
            Todo tu stack,
            <br />
            en un solo lugar.
          </h2>
        </div>
        <div>
          <p className="text-sm leading-relaxed text-carbon-200 md:text-base">{profile.intro}</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {profile.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-carbon-600 px-4 py-1.5 text-xs text-carbon-200"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
