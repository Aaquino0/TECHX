import Button from '../components/Button'
import { habilidades } from '../data/projetos'
import foto from '../assets/alan-hero.webp'

function Home() {
  return (
    <section className="flex flex-col-reverse items-center gap-10 md:flex-row">
      <div className="flex-1">
        <p className="text-indigo-600 dark:text-indigo-300">Olá, eu sou</p>
        <h1 className="mt-1 text-4xl font-bold md:text-5xl">Alan Aquino</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
          Analista de Negócios e estudante de Análise e Desenvolvimento de Sistemas. Crio automações e integrações que
          tiram trabalho manual dos setores do Grupo CEUMA.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/projetos">Ver projetos</Button>
          <Button href="https://github.com/Aaquino0" variante="secundario">
            GitHub
          </Button>
        </div>

        <h2 className="mt-10 font-semibold">Habilidades</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {habilidades.map((habilidade) => (
            <span key={habilidade} className="rounded-full bg-indigo-100 px-3 py-1 text-sm text-indigo-800 dark:bg-indigo-900 dark:text-indigo-100">
              {habilidade}
            </span>
          ))}
        </div>
      </div>

      <img src={foto} alt="Foto de Alan Aquino" className="w-56 rounded-full bg-indigo-100 md:w-72 dark:bg-slate-800" />
    </section>
  )
}

export default Home
