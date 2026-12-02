import { useState } from 'react'
import Contador from './components/Contador'
import ListaProdutos from './components/ListaProdutos'
import Carrinho from './components/Carrinho'
import Checkout from './components/Checkout'

const produtos = [
  { id: 1, nome: 'Teclado', preco: 120 },
  { id: 2, nome: 'Mouse', preco: 60 },
  { id: 3, nome: 'Monitor', preco: 850 },
  { id: 4, nome: 'Headset', preco: 199.9 },
]

function App() {
  const [carrinho, setCarrinho] = useState([])

  function adicionar(produto) {
    const existe = carrinho.find((item) => item.id === produto.id)

    if (existe) {
      setCarrinho(
        carrinho.map((item) => (item.id === produto.id ? { ...item, quantidade: item.quantidade + 1 } : item)),
      )
    } else {
      setCarrinho([...carrinho, { ...produto, quantidade: 1 }])
    }
  }

  function remover(id) {
    setCarrinho(carrinho.filter((item) => item.id !== id))
  }

  const quantidadeItens = carrinho.reduce((soma, item) => soma + item.quantidade, 0)

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-900 p-6 text-center text-white">
        <h1 className="text-2xl font-bold">Loja TECHX</h1>
        <p className="text-blue-200">{quantidadeItens} item(ns) no carrinho</p>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 p-6 md:grid-cols-2">
        <div className="flex flex-col gap-6">
          <Contador />
          <div>
            <h2 className="mb-3 text-lg font-bold">Produtos</h2>
            <ListaProdutos produtos={produtos} onAdicionar={adicionar} />
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <Carrinho itens={carrinho} onRemover={remover} />
          <Checkout quantidadeItens={quantidadeItens} />
        </div>
      </main>
    </div>
  )
}

export default App
