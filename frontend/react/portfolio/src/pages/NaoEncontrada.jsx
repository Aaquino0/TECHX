import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold">Página não encontrada</h1>
      <Link to="/" className="mt-4 inline-block text-indigo-600 hover:underline dark:text-indigo-300">
        Voltar para o início
      </Link>
    </div>
  )
}

export default NaoEncontrada
