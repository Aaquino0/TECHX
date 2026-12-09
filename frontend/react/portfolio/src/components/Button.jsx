import { Link } from 'react-router-dom'

function Button({ children, href, variante = 'primario' }) {
  const estilos = {
    primario: 'bg-indigo-600 text-white hover:bg-indigo-700',
    secundario: 'border border-indigo-600 text-indigo-600 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-slate-800',
  }

  const classes = `inline-block rounded-lg px-5 py-2 font-medium transition ${estilos[variante]}`

  if (href.startsWith('/')) {
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" className={classes}>
      {children}
    </a>
  )
}

export default Button
