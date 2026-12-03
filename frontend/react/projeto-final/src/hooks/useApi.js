import { useEffect, useState } from 'react'
import { NaoEncontradoError } from '../services/api'

// Executa uma função da API sempre que as dependências mudam
// e devolve os dados junto com o estado da requisição.
export function useApi(funcao, dependencias) {
  const [dados, setDados] = useState(null)
  const [status, setStatus] = useState('loading')
  const [erro, setErro] = useState('')

  useEffect(() => {
    let cancelado = false

    async function carregar() {
      setStatus('loading')
      setErro('')

      try {
        const resultado = await funcao()
        if (!cancelado) {
          setDados(resultado)
          setStatus('success')
        }
      } catch (e) {
        if (!cancelado) {
          setDados(null)
          setErro(e.message)
          setStatus(e instanceof NaoEncontradoError ? 'not-found' : 'error')
        }
      }
    }

    carregar()

    return () => {
      cancelado = true
    }
    // a lista de dependências vem de quem usa o hook
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, dependencias)

  return { dados, status, erro }
}
