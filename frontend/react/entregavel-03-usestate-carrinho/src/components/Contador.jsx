import { useState } from 'react'

function Contador() {
  const [valor, setValor] = useState(0)

  console.log('Contador renderizou com valor', valor)

  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-2 text-lg font-bold">Contador (exercício guiado)</h2>
      <div className="flex items-center gap-4">
        <button onClick={() => setValor(valor - 1)} className="rounded bg-gray-200 px-3 py-1 font-bold">
          -
        </button>
        <span className="w-8 text-center text-2xl font-bold">{valor}</span>
        <button onClick={() => setValor(valor + 1)} className="rounded bg-gray-200 px-3 py-1 font-bold">
          +
        </button>
        <button onClick={() => setValor(0)} className="text-sm text-blue-600 underline">
          zerar
        </button>
      </div>
      <p className="mt-2 text-sm text-gray-500">A cada clique o estado muda e o React renderiza o componente de novo.</p>
    </div>
  )
}

export default Contador
