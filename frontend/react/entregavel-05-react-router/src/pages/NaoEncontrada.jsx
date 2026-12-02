import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <section className="rounded-lg bg-white p-6 text-center shadow">
      <h1 className="mb-2 text-2xl font-bold">Página não encontrada</h1>
      <Link to="/" className="text-blue-600 hover:underline">
        Voltar para a Home
      </Link>
    </section>
  )
}

export default NaoEncontrada
