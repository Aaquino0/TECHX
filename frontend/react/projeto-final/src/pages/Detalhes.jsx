import { Link, useNavigate, useParams } from 'react-router-dom'
import { buscarEpisodios, buscarPersonagem } from '../services/api'
import { useApi } from '../hooks/useApi'
import { useFavoritos } from '../hooks/useFavoritos'
import StatusBadge from '../components/StatusBadge'
import Button from '../components/Button'
import { Carregando, Erro, NadaEncontrado } from '../components/EstadoRequisicao'

async function carregarDetalhes(id) {
  const personagem = await buscarPersonagem(id)
  const episodios = await buscarEpisodios(personagem.episode)
  return { personagem, episodios }
}

function Detalhes() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { ehFavorito, alternarFavorito } = useFavoritos()
  const { dados, status, erro } = useApi(() => carregarDetalhes(id), [id])

  if (status === 'loading') return <Carregando />
  if (status === 'error') return <Erro mensagem={erro} />
  if (status === 'not-found') {
    return <NadaEncontrado mensagem={`Não existe personagem com o ID ${id}.`} />
  }

  const { personagem, episodios } = dados
  const favorito = ehFavorito(personagem.id)

  const informacoes = [
    ['Espécie', personagem.species],
    ['Gênero', personagem.gender],
    ['Origem', personagem.origin.name],
    ['Última localização', personagem.location.name],
    ['Aparece em', `${episodios.length} episódio(s)`],
  ]

  return (
    <section className="flex flex-col gap-6">
      <button onClick={() => navigate(-1)} className="self-start text-emerald-600 hover:underline">
        ← Voltar
      </button>

      <div className="flex flex-col gap-6 rounded-lg bg-white p-6 shadow md:flex-row dark:bg-gray-800">
        <img src={personagem.image} alt={personagem.name} className="w-full rounded-lg md:w-64" />
        <div className="flex-1">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold">{personagem.name}</h1>
            <StatusBadge status={personagem.status} />
          </div>
          <dl className="mb-6 grid gap-2 sm:grid-cols-2">
            {informacoes.map(([rotulo, valor]) => (
              <div key={rotulo}>
                <dt className="text-sm text-gray-500 dark:text-gray-400">{rotulo}</dt>
                <dd className="font-medium">{valor}</dd>
              </div>
            ))}
          </dl>
          <Button variant={favorito ? 'secondary' : 'primary'} onClick={() => alternarFavorito(personagem)}>
            {favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          </Button>
        </div>
      </div>

      <div className="rounded-lg bg-white p-6 shadow dark:bg-gray-800">
        <h2 className="mb-3 text-xl font-bold">Episódios</h2>
        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {episodios.map((episodio) => (
            <li key={episodio.id} className="rounded-md bg-gray-100 p-2 text-sm dark:bg-gray-700">
              <span className="font-mono text-emerald-700 dark:text-emerald-400">{episodio.episode}</span>{' '}
              {episodio.name}
            </li>
          ))}
        </ul>
      </div>

      <Link to="/personagens" className="self-start text-emerald-600 hover:underline">
        Ver todos os personagens
      </Link>
    </section>
  )
}

export default Detalhes
