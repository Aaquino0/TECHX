import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge'
import { useFavoritos } from '../hooks/useFavoritos'

function Card({ personagem }) {
  const { ehFavorito, alternarFavorito } = useFavoritos()
  const favorito = ehFavorito(personagem.id)

  return (
    <div className="overflow-hidden rounded-lg bg-white shadow transition-shadow hover:shadow-lg dark:bg-gray-800">
      <Link to={`/personagem/${personagem.id}`}>
        <img src={personagem.image} alt={personagem.name} className="aspect-square w-full object-cover" />
      </Link>
      <div className="flex items-start justify-between gap-2 p-3">
        <div>
          <Link
            to={`/personagem/${personagem.id}`}
            className="font-bold text-gray-800 hover:text-emerald-600 dark:text-gray-100"
          >
            {personagem.name}
          </Link>
          <div className="mt-1 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
            <StatusBadge status={personagem.status} />
            <span>{personagem.species}</span>
          </div>
        </div>
        <button
          onClick={() => alternarFavorito(personagem)}
          aria-label={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          className={`text-2xl leading-none ${favorito ? 'text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`}
        >
          ★
        </button>
      </div>
    </div>
  )
}

export default Card
