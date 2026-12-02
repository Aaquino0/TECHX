const cores = {
  azul: 'bg-blue-100 text-blue-800',
  verde: 'bg-green-100 text-green-800',
  amarelo: 'bg-yellow-100 text-yellow-800',
  cinza: 'bg-gray-100 text-gray-800',
}

function Badge({ children, cor = 'cinza' }) {
  return <span className={`rounded-full px-2 py-1 text-xs font-semibold ${cores[cor]}`}>{children}</span>
}

export default Badge
