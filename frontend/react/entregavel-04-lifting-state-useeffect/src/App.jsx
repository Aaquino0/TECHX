import { useEffect, useState } from 'react'
import Formulario from './components/Formulario'
import Lista from './components/Lista'
import Resumo from './components/Resumo'
import Cronometro from './components/Cronometro'

function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: 'Estudar useEffect', concluida: false },
    { id: 2, texto: 'Fazer o entregável 4', concluida: false },
    { id: 3, texto: 'Revisar useState', concluida: true },
  ])
  const [mostrarCronometro, setMostrarCronometro] = useState(true)

  const pendentes = tarefas.filter((tarefa) => !tarefa.concluida).length

  useEffect(() => {
    document.title = `${pendentes} tarefa(s) pendente(s)`
  }, [pendentes])

  function adicionar(texto) {
    setTarefas([...tarefas, { id: Date.now(), texto, concluida: false }])
  }

  function alternar(id) {
    setTarefas(tarefas.map((tarefa) => (tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa)))
  }

  function remover(id) {
    setTarefas(tarefas.filter((tarefa) => tarefa.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-900 p-6 text-center text-white">
        <h1 className="text-2xl font-bold">Gerenciador de Tarefas</h1>
      </header>

      <main className="mx-auto flex max-w-xl flex-col gap-4 p-6">
        <Formulario onAdicionar={adicionar} />
        <Resumo total={tarefas.length} pendentes={pendentes} />
        <Lista tarefas={tarefas} onAlternar={alternar} onRemover={remover} />

        <div className="mt-4 flex items-center justify-between border-t pt-4">
          {mostrarCronometro ? <Cronometro /> : <p className="text-sm text-gray-500">Cronômetro desligado.</p>}
          <button
            onClick={() => setMostrarCronometro(!mostrarCronometro)}
            className="text-sm text-blue-600 hover:underline"
          >
            {mostrarCronometro ? 'Desligar cronômetro' : 'Ligar cronômetro'}
          </button>
        </div>
      </main>
    </div>
  )
}

export default App
