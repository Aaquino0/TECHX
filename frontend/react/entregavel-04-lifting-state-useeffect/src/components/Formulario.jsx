import { useState } from 'react'

function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')

  function handleSubmit(evento) {
    evento.preventDefault()
    if (texto.trim() === '') return

    onAdicionar(texto.trim())
    setTexto('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Nova tarefa"
        className="flex-1 rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200"
      />
      <button type="submit" className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
        Adicionar
      </button>
    </form>
  )
}

export default Formulario
