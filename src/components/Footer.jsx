import { profile } from "../data/profile"

export default function Footer() {
  return (
    <footer className="border-t border-carbon-600/50 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-xs text-carbon-400 md:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.handle}
        </p>
        <p className="uppercase tracking-widest">Hecho con React + Vite · rama develop</p>
      </div>
    </footer>
  )
}
