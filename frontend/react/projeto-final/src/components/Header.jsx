import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useTema } from '../hooks/useTema'
import { useFavoritos } from '../hooks/useFavoritos'

function Header() {
  const [menuAberto, setMenuAberto] = useState(false)
  const { tema, alternarTema } = useTema()
  const { favoritos } = useFavoritos()

  const links = [
    { para: '/', texto: 'Home' },
    { para: '/personagens', texto: 'Personagens' },
    { para: '/favoritos', texto: `Favoritos (${favoritos.length})` },
    { para: '/sobre', texto: 'Sobre' },
  ]

  function classeLink({ isActive }) {
    return `block rounded-md px-3 py-2 ${
      isActive ? 'bg-emerald-600 font-bold text-white' : 'text-gray-200 hover:bg-gray-800'
    }`
  }

  const botaoTema = (
    <button
      onClick={alternarTema}
      className="rounded-md border border-gray-600 px-3 py-2 text-sm text-gray-200 hover:bg-gray-800"
    >
      {tema === 'claro' ? 'Modo escuro' : 'Modo claro'}
    </button>
  )

  return (
    <header className="sticky top-0 z-10 bg-gray-900 shadow">
      <div className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <NavLink to="/" className="text-xl font-bold text-emerald-400">
          Multiverso Explorer
        </NavLink>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink key={link.para} to={link.para} end={link.para === '/'} className={classeLink}>
              {link.texto}
            </NavLink>
          ))}
          {botaoTema}
        </nav>

        <button
          onClick={() => setMenuAberto(!menuAberto)}
          className="rounded-md px-3 py-1 text-gray-200 md:hidden"
          aria-label="Abrir menu"
        >
          {menuAberto ? 'Fechar' : 'Menu'}
        </button>
      </div>

      {menuAberto && (
        <nav className="flex flex-col gap-1 px-4 pb-4 md:hidden">
          {links.map((link) => (
            <NavLink
              key={link.para}
              to={link.para}
              end={link.para === '/'}
              className={classeLink}
              onClick={() => setMenuAberto(false)}
            >
              {link.texto}
            </NavLink>
          ))}
          {botaoTema}
        </nav>
      )}
    </header>
  )
}

export default Header
