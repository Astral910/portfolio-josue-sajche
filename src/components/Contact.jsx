import { Mail } from "lucide-react"
import GitHubIcon from "./GitHubIcon"
import { profile } from "../data/profile"

export default function Contact() {
  return (
    <section id="contacto" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-carbon-600/50 bg-carbon-800/30 p-10 text-center md:p-16">
          <p className="text-xs uppercase tracking-[0.3em] text-carbon-400">Contacto</p>
          <h2 className="mt-4 font-display text-3xl font-bold text-carbon-50 md:text-5xl">
            Da el siguiente paso.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-carbon-200">
            ¿Proyecto, colaboración o solo quieres ver más código? Escríbeme.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-carbon-50 px-8 py-3.5 text-xs font-medium uppercase tracking-wider text-carbon-950 transition hover:bg-white"
            >
              <Mail size={16} />
              {profile.email}
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-carbon-600 px-8 py-3.5 text-xs uppercase tracking-wider text-carbon-50 transition hover:border-carbon-400"
            >
              <GitHubIcon size={16} />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
