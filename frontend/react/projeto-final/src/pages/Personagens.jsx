import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { buscarPersonagens } from '../services/api'
import { useApi } from '../hooks/useApi'
import Card from '../components/Card'
import Button from '../components/Button'
import Paginacao from '../components/Paginacao'
import { Carregando, Erro, NadaEncontrado } from '../components/EstadoRequisicao'

function Personagens() {
  const [parametros, setParametros] = useSearchParams()
  const pagina = Number(parametros.get('pagina')) || 1
  const nome = parametros.get('nome') || ''
  const status = parametros.get('status') || ''

  const [textoBusca, setTextoBusca] = useState(nome)

  const resultado = useApi(() => buscarPersonagens({ pagina, nome, status }), [pagina, nome, status])

  function atualizar(novos) {
    const proximo = { pagina, nome, status, ...novos }
    const limpos = {}
    if (proximo.pagina > 1) limpos.pagina = proximo.pagina
    if (proximo.nome) limpos.nome = proximo.nome
    if (proximo.status) limpos.status = proximo.status
    setParametros(limpos)
  }

  function handleSubmit(evento) {
    evento.preventDefault()
    atualizar({ nome: textoBusca.trim(), pagina: 1 })
  }

  function limpar() {
    setTextoBusca('')
    setParametros({})
  }

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Personagens</h1>

      <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-2 sm:flex-row">
        <input
          value={textoBusca}
          onChange={(e) => setTextoBusca(e.target.value)}
          placeholder="Buscar por nome (ex.: rick, morty, summer)"
          className="flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-300 dark:border-gray-700 dark:bg-gray-800"
        />
        <select
          value={status}
          onChange={(e) => atualizar({ status: e.target.value, pagina: 1 })}
          className="rounded-md border border-gray-300 bg-white px-3 py-2 dark:border-gray-700 dark:bg-gray-800"
          aria-label="Filtrar por status"
        >
          <option value="">Todos os status</option>
          <option value="alive">Vivo</option>
          <option value="dead">Morto</option>
          <option value="unknown">Desconhecido</option>
        </select>
        <Button type="submit">Buscar</Button>
      </form>

      {resultado.status === 'loading' && <Carregando />}
      {resultado.status === 'error' && <Erro mensagem={resultado.erro} />}
      {resultado.status === 'not-found' && (
        <NadaEncontrado mensagem={`Nenhum personagem encontrado para "${nome}".`} onLimpar={limpar} />
      )}

      {resultado.status === 'success' && (
        <>
          <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">{resultado.dados.total} personagem(ns)</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {resultado.dados.personagens.map((personagem) => (
              <Card key={personagem.id} personagem={personagem} />
            ))}
          </div>
          <Paginacao
            pagina={pagina}
            totalPaginas={resultado.dados.totalPaginas}
            onMudar={(nova) => atualizar({ pagina: nova })}
          />
        </>
      )}
    </section>
  )
}

export default Personagens
