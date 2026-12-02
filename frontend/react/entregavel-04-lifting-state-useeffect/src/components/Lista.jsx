function Lista({ tarefas, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return <p className="text-gray-500">Nenhuma tarefa cadastrada.</p>
  }

  return (
    <ul className="flex flex-col gap-2">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex items-center justify-between rounded-md bg-white p-3 shadow-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={tarefa.concluida} onChange={() => onAlternar(tarefa.id)} />
            <span className={tarefa.concluida ? 'text-gray-400 line-through' : ''}>{tarefa.texto}</span>
          </label>
          <button onClick={() => onRemover(tarefa.id)} className="text-sm text-red-600 hover:underline">
            remover
          </button>
        </li>
      ))}
    </ul>
  )
}

export default Lista
