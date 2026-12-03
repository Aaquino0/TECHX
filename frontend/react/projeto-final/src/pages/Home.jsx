import { Link } from 'react-router-dom'
import { buscarPersonagens } from '../services/api'
import { useApi } from '../hooks/useApi'
import Card from '../components/Card'
import { Carregando, Erro } from '../components/EstadoRequisicao'

function Home() {
  const { dados, status, erro } = useApi(() => buscarPersonagens({ pagina: 1 }), [])

  return (
    <div className="flex flex-col gap-8">
      <section className="rounded-lg bg-gray-900 p-8 text-center text-white">
        <h1 className="mb-3 text-3xl font-bold text-emerald-400 sm:text-4xl">Multiverso Explorer</h1>
        <p className="mx-auto mb-6 max-w-xl text-gray-300">
          Pesquise os personagens de Rick and Morty, veja os detalhes e os episódios de cada um e monte a sua lista
          de favoritos.
        </p>
        <Link to="/personagens" className="rounded-md bg-emerald-600 px-5 py-3 font-medium hover:bg-emerald-700">
          Explorar personagens
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold">Alguns personagens</h2>
        {status === 'loading' && <Carregando />}
        {status === 'error' && <Erro mensagem={erro} />}
        {status === 'success' && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {dados.personagens.slice(0, 8).map((personagem) => (
              <Card key={personagem.id} personagem={personagem} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default Home
