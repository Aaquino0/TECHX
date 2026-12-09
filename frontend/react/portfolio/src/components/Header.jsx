import { NavLink } from 'react-router-dom'
import { useTema } from '../hooks/useTema'

function Header() {
  const { tema, alternarTema } = useTema()

  const estiloLink = ({ isActive }) =>
    isActive ? 'font-semibold text-indigo-600 dark:text-indigo-300' : 'hover:text-indigo-600 dark:hover:text-indigo-300'

  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <NavLink to="/" className="text-xl font-bold">
          Alan Aquino
        </NavLink>

        <nav className="flex items-center gap-5">
          <NavLink to="/" end className={estiloLink}>
            Início
          </NavLink>
          <NavLink to="/projetos" className={estiloLink}>
            Projetos
          </NavLink>
          <NavLink to="/sobre" className={estiloLink}>
            Sobre
          </NavLink>
          <button
            onClick={alternarTema}
            className="rounded-lg border border-slate-300 px-3 py-1 text-sm dark:border-slate-600"
          >
            {tema === 'claro' ? 'Modo escuro' : 'Modo claro'}
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
