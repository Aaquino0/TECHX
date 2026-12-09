const URL_BASE = 'https://api.github.com'

export async function buscarRepositorios(usuario) {
  const resposta = await fetch(`${URL_BASE}/users/${usuario}/repos?sort=updated&per_page=100`)

  if (!resposta.ok) {
    throw new Error('Não foi possível carregar os repositórios.')
  }

  const repositorios = await resposta.json()
  return repositorios.filter((repo) => !repo.fork && repo.description)
}
