import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <section className="rounded-lg bg-white p-8 text-center shadow dark:bg-gray-800">
      <h1 className="mb-2 text-2xl font-bold">Página não encontrada</h1>
      <p className="mb-4 text-gray-600 dark:text-gray-400">Esse endereço não existe neste universo.</p>
      <Link to="/" className="text-emerald-600 hover:underline">
        Voltar para a Home
      </Link>
    </section>
  )
}

export default NaoEncontrada
