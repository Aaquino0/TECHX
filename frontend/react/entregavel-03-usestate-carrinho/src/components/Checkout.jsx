import { useState } from 'react'

function Checkout({ quantidadeItens }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState('')
  const [enviado, setEnviado] = useState(false)

  function handleSubmit(evento) {
    evento.preventDefault()

    if (nome.trim() === '') {
      setErro('Informe seu nome para finalizar a compra.')
      setEnviado(false)
      return
    }

    setErro('')
    setEnviado(true)
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg bg-white p-4 shadow">
      <h2 className="mb-3 text-lg font-bold">Checkout</h2>

      <label className="mb-1 block text-sm font-medium" htmlFor="nome">
        Nome
      </label>
      <input
        id="nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        className={`w-full rounded-md border px-3 py-2 outline-none ${
          erro ? 'border-red-500 bg-red-50' : 'border-gray-300'
        }`}
        placeholder="Seu nome"
      />
      {erro && <p className="mt-1 text-sm text-red-600">{erro}</p>}

      <button type="submit" className="mt-4 w-full rounded-md bg-green-600 py-2 text-white hover:bg-green-700">
        Finalizar compra
      </button>

      {enviado && (
        <p className="mt-3 rounded-md bg-green-100 p-2 text-green-800">
          Pedido de {nome} com {quantidadeItens} item(ns) confirmado.
        </p>
      )}
    </form>
  )
}

export default Checkout
