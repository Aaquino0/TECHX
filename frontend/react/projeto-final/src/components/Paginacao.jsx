import Button from './Button'

function Paginacao({ pagina, totalPaginas, onMudar }) {
  return (
    <div className="mt-6 flex items-center justify-center gap-4">
      <Button variant="outline" disabled={pagina <= 1} onClick={() => onMudar(pagina - 1)}>
        Anterior
      </Button>
      <span className="text-sm text-gray-600 dark:text-gray-300">
        Página {pagina} de {totalPaginas}
      </span>
      <Button variant="outline" disabled={pagina >= totalPaginas} onClick={() => onMudar(pagina + 1)}>
        Próxima
      </Button>
    </div>
  )
}

export default Paginacao
