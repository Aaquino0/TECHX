import { Link, useParams } from 'react-router-dom'
import { cursos } from '../dados'

function Detalhes() {
  const { id } = useParams()
  const curso = cursos.find((item) => item.id === Number(id))

  if (!curso) {
    return (
      <section className="rounded-lg bg-white p-6 shadow">
        <p className="mb-4">Nenhum curso encontrado com o ID {id}.</p>
        <Link to="/cursos" className="text-blue-600 hover:underline">
          Voltar para a lista
        </Link>
      </section>
    )
  }

  return (
    <section className="rounded-lg bg-white p-6 shadow">
      <p className="mb-2 text-sm text-gray-500">ID vindo da URL: {id}</p>
      <h1 className="mb-2 text-2xl font-bold text-blue-900">{curso.nome}</h1>
      <p className="mb-4 text-gray-600">{curso.descricao}</p>
      <p className="mb-6">
        <strong>Área:</strong> {curso.area} | <strong>Carga horária:</strong> {curso.horas}h
      </p>
      <Link to="/cursos" className="text-blue-600 hover:underline">
        Voltar para a lista
      </Link>
    </section>
  )
}

export default Detalhes
