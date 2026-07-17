import { ExternalLink, Star } from "lucide-react"
import GitHubIcon from "./GitHubIcon"

export default function ProjectCard({ project, large = false }) {
  return (
    <article
      className={`group flex flex-col rounded-2xl border border-carbon-600/60 bg-carbon-800/40 p-6 transition duration-300 hover:border-carbon-400/40 hover:bg-carbon-800/80 ${
        large ? "md:p-8" : ""
      }`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          {project.featured && (
            <span className="mb-2 inline-flex items-center gap-1 text-[10px] uppercase tracking-widest text-carbon-400">
              <Star size={10} fill="currentColor" />
              Destacado
            </span>
          )}
          <h3
            className={`font-display font-bold text-carbon-50 ${large ? "text-2xl md:text-3xl" : "text-lg"}`}
          >
            {project.name}
          </h3>
          <p className="mt-1 text-xs text-carbon-400">{project.year}</p>
        </div>
      </div>

      <p className={`flex-1 text-carbon-200 ${large ? "text-sm leading-relaxed md:text-base" : "text-xs leading-relaxed"}`}>
        {project.description}
      </p>

      <p className="mt-4 text-xs text-carbon-400 italic">{project.impact}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md bg-carbon-700/80 px-2.5 py-1 text-[10px] uppercase tracking-wide text-carbon-200"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 flex gap-3 border-t border-carbon-600/50 pt-5">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-carbon-200 transition hover:text-carbon-50"
          >
            <GitHubIcon size={14} />
            Repo
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-carbon-200 transition hover:text-carbon-50"
          >
            <ExternalLink size={14} />
            Demo
          </a>
        )}
        {!project.github && !project.demo && (
          <span className="text-xs text-carbon-500">Proyecto local</span>
        )}
      </div>
    </article>
  )
}
