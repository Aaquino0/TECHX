const estilos = {
  success: { caixa: 'bg-green-100 text-green-800 border-green-500', titulo: 'Sucesso' },
  error: { caixa: 'bg-red-100 text-red-800 border-red-500', titulo: 'Erro' },
  warning: { caixa: 'bg-yellow-100 text-yellow-800 border-yellow-500', titulo: 'Atenção' },
}

function Alert({ variant = 'success', children }) {
  const estilo = estilos[variant]

  return (
    <div className={`rounded-md border-l-4 p-4 ${estilo.caixa}`}>
      <strong className="block">{estilo.titulo}</strong>
      <span>{children}</span>
    </div>
  )
}

export default Alert
