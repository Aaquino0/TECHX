function Resumo({ total, pendentes }) {
  return (
    <div className="flex gap-4 text-sm">
      <span className="rounded-full bg-blue-100 px-3 py-1 text-blue-800">Total: {total}</span>
      <span className="rounded-full bg-yellow-100 px-3 py-1 text-yellow-800">Pendentes: {pendentes}</span>
      <span className="rounded-full bg-green-100 px-3 py-1 text-green-800">Concluídas: {total - pendentes}</span>
    </div>
  )
}

export default Resumo
