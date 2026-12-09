import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { projetos } from '../data/projetos'
import { buscarRepositorios } from '../services/api'

function Projetos() {
  const [repositorios, setRepositorios] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    buscarRepositorios('Aaquino0')
      .then((dados) => setRepositorios(dados))
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false))
  }, [])

  return (
    <>
      <h1 className="text-3xl font-bold">Projetos</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">Soluções que desenvolvi no trabalho.</p>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {projetos.map((projeto) => (
          <Card
            key={projeto.id}
            titulo={projeto.titulo}
            subtitulo={projeto.local}
            descricao={projeto.descricao}
            tags={projeto.tecnologias}
          />
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-bold">Repositórios no GitHub</h2>
      <p className="mt-2 text-slate-600 dark:text-slate-300">Carregados em tempo real pela API do GitHub.</p>

      {carregando && <p className="mt-6">Carregando repositórios...</p>}
      {erro && <p className="mt-6 text-red-600">{erro}</p>}

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {repositorios.map((repo) => (
          <Card
            key={repo.id}
            titulo={repo.name}
            descricao={repo.description}
            tags={repo.language ? [repo.language] : []}
            link={repo.html_url}
          />
        ))}
      </div>
    </>
  )
}

export default Projetos
