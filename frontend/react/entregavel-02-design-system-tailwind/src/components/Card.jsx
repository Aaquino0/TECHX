import Badge from './Badge'

function Card({ titulo, descricao, nivel, cor }) {
  return (
    <div className="rounded-lg bg-white p-4 shadow-md">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-lg font-bold text-blue-900">{titulo}</h3>
        <Badge cor={cor}>{nivel}</Badge>
      </div>
      <p className="text-gray-600">{descricao}</p>
    </div>
  )
}

export default Card
