import { Link } from 'react-router-dom'

function Home() {
  return (
    <section className="rounded-lg bg-white p-8 text-center shadow">
      <h1 className="mb-3 text-3xl font-bold text-blue-900">Catálogo de Cursos</h1>
      <p className="mb-6 text-gray-600">Veja os cursos da trilha de desenvolvimento e os detalhes de cada um.</p>
      <Link to="/cursos" className="rounded-md bg-blue-600 px-5 py-2 text-white hover:bg-blue-700">
        Ver cursos
      </Link>
    </section>
  )
}

export default Home
