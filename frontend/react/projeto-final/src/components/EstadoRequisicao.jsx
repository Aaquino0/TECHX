import Button from './Button'

export function Carregando() {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-gray-500 dark:text-gray-400">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-600"></div>
      <p>Carregando...</p>
    </div>
  )
}

export function Erro({ mensagem }) {
  return (
    <div className="rounded-md border-l-4 border-red-500 bg-red-100 p-4 text-red-800">
      <strong className="block">Falha ao carregar os dados</strong>
      <span>{mensagem} Verifique a internet e tente de novo.</span>
    </div>
  )
}

export function NadaEncontrado({ mensagem, onLimpar }) {
  return (
    <div className="rounded-lg bg-white p-8 text-center shadow dark:bg-gray-800 dark:text-gray-100">
      <h2 className="mb-2 text-xl font-bold">Nada encontrado</h2>
      <p className="mb-4 text-gray-600 dark:text-gray-400">{mensagem}</p>
      {onLimpar && (
        <Button variant="secondary" onClick={onLimpar}>
          Limpar busca
        </Button>
      )}
    </div>
  )
}
