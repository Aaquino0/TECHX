const tecnologias = [
  'React 19 com Vite',
  'Tailwind CSS',
  'React Router (rotas, rota dinâmica e parâmetros de busca)',
  'Context API (tema claro/escuro e favoritos)',
  'localStorage',
  'Rick and Morty API',
]

function Sobre() {
  return (
    <section className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
      <h1 className="mb-3 text-2xl font-bold">Sobre o projeto</h1>
      <p className="mb-4 text-gray-600 dark:text-gray-300">
        Projeto final da disciplina Desenvolvimento de Interfaces Dinâmicas e Reativas (TECHX - Frontend Faixas Azuis).
        A aplicação consome a Rick and Morty API para listar, pesquisar e detalhar personagens da série.
      </p>
      <h2 className="mb-2 font-bold">Tecnologias</h2>
      <ul className="list-inside list-disc text-gray-600 dark:text-gray-300">
        {tecnologias.map((tecnologia) => (
          <li key={tecnologia}>{tecnologia}</li>
        ))}
      </ul>
    </section>
  )
}

export default Sobre
