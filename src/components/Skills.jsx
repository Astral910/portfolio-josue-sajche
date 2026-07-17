import { profile } from "../data/profile"

export default function Skills() {
  return (
    <section id="skills" className="border-t border-carbon-600/50 bg-carbon-900 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-16 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-carbon-400">Capacidades</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-carbon-50 md:text-4xl">
            Administra todo tu stack
            <br />
            con un solo plan.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.skills.map((skill) => (
            <div
              key={skill.name}
              className="rounded-2xl border border-carbon-600/50 bg-carbon-800/30 p-6 transition hover:border-carbon-400/30"
            >
              <p className="font-display text-base font-semibold text-carbon-50">{skill.name}</p>
              <p className="mt-2 text-xs uppercase tracking-widest text-carbon-400">{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
