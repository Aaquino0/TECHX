const URL_BASE = 'https://pokeapi.co/api/v2/pokemon'

export class NaoEncontradoError extends Error {}

export async function buscarPokemon(nomeOuId) {
  const resposta = await fetch(`${URL_BASE}/${String(nomeOuId).toLowerCase().trim()}`)

  if (resposta.status === 404) {
    throw new NaoEncontradoError(`Nenhum Pokémon encontrado para "${nomeOuId}".`)
  }

  if (!resposta.ok) {
    throw new Error(`Erro ${resposta.status} ao consultar a API.`)
  }

  const dados = await resposta.json()

  return {
    id: dados.id,
    nome: dados.name,
    imagem: dados.sprites.other['official-artwork'].front_default || dados.sprites.front_default,
    tipos: dados.types.map((t) => t.type.name),
    altura: dados.height / 10,
    peso: dados.weight / 10,
    habilidades: dados.abilities.map((a) => a.ability.name),
  }
}
