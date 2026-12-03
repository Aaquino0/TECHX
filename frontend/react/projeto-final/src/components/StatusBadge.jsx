const cores = {
  Alive: { classe: 'bg-green-100 text-green-800', texto: 'Vivo' },
  Dead: { classe: 'bg-red-100 text-red-800', texto: 'Morto' },
  unknown: { classe: 'bg-gray-200 text-gray-800', texto: 'Desconhecido' },
}

function StatusBadge({ status }) {
  const cor = cores[status] || cores.unknown
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${cor.classe}`}>{cor.texto}</span>
}

export default StatusBadge
