import { Link } from 'react-router-dom'
import { useFavoritos } from '../hooks/useFavoritos'
import Card from '../components/Card'

function Favoritos() {
  const { favoritos } = useFavoritos()

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Favoritos</h1>

      {favoritos.length === 0 ? (
        <div className="rounded-lg bg-white p-8 text-center shadow dark:bg-gray-800">
          <p className="mb-4 text-gray-600 dark:text-gray-400">
            Você ainda não favoritou ninguém. Clique na estrela de um personagem para guardar aqui.
          </p>
          <Link to="/personagens" className="text-emerald-600 hover:underline">
            Ver personagens
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {favoritos.map((personagem) => (
            <Card key={personagem.id} personagem={personagem} />
          ))}
        </div>
      )}

      <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">Os favoritos ficam salvos no navegador (localStorage).</p>
    </section>
  )
}

export default Favoritos
