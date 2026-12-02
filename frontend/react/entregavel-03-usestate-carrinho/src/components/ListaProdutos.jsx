import { useState } from 'react'
import { formatarPreco } from '../utils/formatarPreco'

function ProdutoItem({ produto, onAdicionar }) {
  const [adicionado, setAdicionado] = useState(false)

  function handleClick() {
    onAdicionar(produto)
    setAdicionado(true)
    setTimeout(() => setAdicionado(false), 1000)
  }

  return (
    <div className="flex items-center justify-between rounded-lg bg-white p-4 shadow">
      <div>
        <h3 className="font-semibold">{produto.nome}</h3>
        <p className="text-gray-600">{formatarPreco(produto.preco)}</p>
      </div>
      <button
        onClick={handleClick}
        className={`rounded-md px-4 py-2 text-white transition-colors ${
          adicionado ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
        }`}
      >
        {adicionado ? 'Adicionado!' : 'Adicionar'}
      </button>
    </div>
  )
}

function ListaProdutos({ produtos, onAdicionar }) {
  return (
    <div className="flex flex-col gap-3">
      {produtos.map((produto) => (
        <ProdutoItem key={produto.id} produto={produto} onAdicionar={onAdicionar} />
      ))}
    </div>
  )
}

export default ListaProdutos
