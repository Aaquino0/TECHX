function PokemonCard({ pokemon }) {
  return (
    <div className="flex flex-col items-center rounded-lg bg-white p-6 shadow-md sm:flex-row sm:items-start sm:gap-6">
      <img src={pokemon.imagem} alt={pokemon.nome} className="h-40 w-40" />
      <div>
        <p className="text-sm text-gray-500">#{pokemon.id}</p>
        <h2 className="mb-2 text-2xl font-bold capitalize text-gray-800">{pokemon.nome}</h2>
        <div className="mb-3 flex gap-2">
          {pokemon.tipos.map((tipo) => (
            <span key={tipo} className="rounded-full bg-blue-100 px-3 py-1 text-sm capitalize text-blue-800">
              {tipo}
            </span>
          ))}
        </div>
        <p>
          <strong>Altura:</strong> {pokemon.altura} m | <strong>Peso:</strong> {pokemon.peso} kg
        </p>
        <p className="capitalize">
          <strong>Habilidades:</strong> {pokemon.habilidades.join(', ')}
        </p>
      </div>
    </div>
  )
}

export default PokemonCard
