import { useEffect, useState } from 'react'
import { buscarPokemon, NaoEncontradoError } from './services/pokeapi'
import PokemonCard from './components/PokemonCard'

function App() {
  const [busca, setBusca] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [status, setStatus] = useState('loading')
  const [mensagemErro, setMensagemErro] = useState('')

  async function carregar(nomeOuId) {
    setStatus('loading')
    setMensagemErro('')

    try {
      const resultado = await buscarPokemon(nomeOuId)
      setPokemon(resultado)
      setStatus('success')
    } catch (erro) {
      setPokemon(null)
      setMensagemErro(erro.message)
      setStatus(erro instanceof NaoEncontradoError ? 'not-found' : 'error')
    }
  }

  // Exercício guiado: função assíncrona chamada dentro do useEffect ao abrir a página
  useEffect(() => {
    async function carregarDestaque() {
      try {
        const resultado = await buscarPokemon(25)
        setPokemon(resultado)
        setStatus('success')
      } catch (erro) {
        setMensagemErro(erro.message)
        setStatus('error')
      }
    }

    carregarDestaque()
  }, [])

  function handleSubmit(evento) {
    evento.preventDefault()
    if (busca.trim() === '') return
    carregar(busca)
  }

  function limpar() {
    setBusca('')
    setPokemon(null)
    setMensagemErro('')
    setStatus('idle')
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-red-600 p-6 text-center text-white">
        <h1 className="text-2xl font-bold">Buscador de Pokémon</h1>
        <p className="text-red-100">Dados da PokéAPI</p>
      </header>

      <main className="mx-auto max-w-2xl p-6">
        <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Nome ou número (ex.: charizard, 150)"
            className="flex-1 rounded-md border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-red-200"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700 disabled:opacity-50"
          >
            Buscar
          </button>
        </form>

        {status === 'loading' && (
          <div className="flex flex-col items-center gap-3 py-10 text-gray-500">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-red-200 border-t-red-600"></div>
            <p>Carregando...</p>
          </div>
        )}

        {status === 'error' && (
          <div className="rounded-md border-l-4 border-red-500 bg-red-100 p-4 text-red-800">
            <strong className="block">Falha na conexão</strong>
            <span>{mensagemErro} Verifique a internet e tente de novo.</span>
          </div>
        )}

        {status === 'not-found' && (
          <div className="rounded-lg bg-white p-8 text-center shadow">
            <p className="mb-2 text-4xl">?</p>
            <h2 className="mb-2 text-xl font-bold">Pokémon não encontrado</h2>
            <p className="mb-4 text-gray-600">{mensagemErro}</p>
            <button onClick={limpar} className="rounded-md bg-gray-800 px-4 py-2 text-white hover:bg-gray-900">
              Limpar
            </button>
          </div>
        )}

        {status === 'success' && pokemon && <PokemonCard pokemon={pokemon} />}

        {status === 'idle' && <p className="text-center text-gray-500">Digite um nome ou número para buscar.</p>}
      </main>
    </div>
  )
}

export default App
