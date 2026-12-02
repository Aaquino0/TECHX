import { formatarPreco } from '../utils/formatarPreco'

function Carrinho({ itens, onRemover }) {
  const total = itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0)

  return (
    <div className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-3 text-lg font-bold">Carrinho</h2>

      {itens.length === 0 ? (
        <p className="text-gray-500">O carrinho está vazio.</p>
      ) : (
        <ul className="mb-3 flex flex-col gap-2">
          {itens.map((item) => (
            <li key={item.id} className="flex items-center justify-between border-b pb-2">
              <span>
                {item.nome} x{item.quantidade}
              </span>
              <div className="flex items-center gap-3">
                <span>{formatarPreco(item.preco * item.quantidade)}</span>
                <button onClick={() => onRemover(item.id)} className="text-sm text-red-600 hover:underline">
                  remover
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="text-right text-lg font-bold">Total: {formatarPreco(total)}</p>
    </div>
  )
}

export default Carrinho
