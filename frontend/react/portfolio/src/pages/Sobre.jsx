import Button from '../components/Button'

function Sobre() {
  return (
    <>
      <h1 className="text-3xl font-bold">Sobre mim</h1>
      <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-300">
        Trabalho como Analista de Negócios na Oxygeni HUB, atendendo o Grupo CEUMA. Conecto sistemas como TOTVS RM,
        Rubeus, Chatwoot e WhatsApp usando n8n e SQL Server.
      </p>

      <h2 className="mt-10 text-xl font-semibold">Formação</h2>
      <ul className="mt-3 space-y-2">
        <li>Análise e Desenvolvimento de Sistemas, TechX, Universidade Ceuma (2026 a 2028)</li>
        <li>Engenharia de Computação, UFMA (2025 a 2028)</li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold">Destaques</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li>Top 5 nas 4 trilhas de IA da graduação</li>
        <li>Top 5 no módulo Machine Learning Dev do TechX</li>
        <li>2º lugar no Hackathon INAED e Fundação Dom Cabral</li>
      </ul>

      <h2 className="mt-10 text-xl font-semibold">Contato</h2>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button href="https://www.linkedin.com/in/alanaquinonina/">LinkedIn</Button>
        <Button href="mailto:aquinoalan.dev@gmail.com" variante="secundario">
          E-mail
        </Button>
      </div>
    </>
  )
}

export default Sobre
