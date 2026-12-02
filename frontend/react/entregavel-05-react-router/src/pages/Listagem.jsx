import { Link } from 'react-router-dom'
import { cursos } from '../dados'

function Listagem() {
  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold text-gray-800">Cursos</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cursos.map((curso) => (
          <Link
            key={curso.id}
            to={`/item/${curso.id}`}
            className="rounded-lg bg-white p-4 shadow transition-shadow hover:shadow-lg"
          >
            <h2 className="text-lg font-bold text-blue-900">{curso.nome}</h2>
            <p className="text-sm text-gray-500">
              {curso.area} - {curso.horas}h
            </p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default Listagem
