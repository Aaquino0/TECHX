const URL_BASE = 'https://rickandmortyapi.com/api'

export class NaoEncontradoError extends Error {}

async function requisitar(caminho) {
  const resposta = await fetch(`${URL_BASE}${caminho}`)

  if (resposta.status === 404) {
    throw new NaoEncontradoError('Nada encontrado para essa busca.')
  }

  if (!resposta.ok) {
    throw new Error(`Erro ${resposta.status} ao consultar a API.`)
  }

  return resposta.json()
}

export async function buscarPersonagens({ pagina = 1, nome = '', status = '' }) {
  const parametros = new URLSearchParams({ page: pagina })
  if (nome) parametros.set('name', nome)
  if (status) parametros.set('status', status)

  const dados = await requisitar(`/character/?${parametros}`)
  return { personagens: dados.results, totalPaginas: dados.info.pages, total: dados.info.count }
}

export function buscarPersonagem(id) {
  return requisitar(`/character/${id}`)
}

export async function buscarEpisodios(urls) {
  const ids = urls.map((url) => url.split('/').pop())
  if (ids.length === 0) return []

  const dados = await requisitar(`/episode/${ids.join(',')}`)
  // quando é um id só, a API devolve um objeto em vez de array
  return Array.isArray(dados) ? dados : [dados]
}
