import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { para: '/', texto: 'Home' },
  { para: '/cursos', texto: 'Cursos' },
]

function NavBar() {
  const [aberto, setAberto] = useState(false)

  function classeLink({ isActive }) {
    return `block rounded-md px-3 py-2 ${isActive ? 'bg-blue-700 font-bold text-white' : 'text-blue-100 hover:bg-blue-800'}`
  }

  return (
    <nav className="fixed left-0 right-0 top-0 z-10 bg-blue-900 shadow">
      <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
        <span className="text-lg font-bold text-white">Catálogo TECHX</span>

        <button onClick={() => setAberto(!aberto)} className="rounded-md px-3 py-1 text-white md:hidden">
          {aberto ? 'Fechar' : 'Menu'}
        </button>

        <ul className="hidden gap-2 md:flex">
          {links.map((link) => (
            <li key={link.para}>
              <NavLink to={link.para} end className={classeLink}>
                {link.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>

      {aberto && (
        <ul className="flex flex-col gap-1 px-4 pb-4 md:hidden">
          {links.map((link) => (
            <li key={link.para}>
              <NavLink to={link.para} end className={classeLink} onClick={() => setAberto(false)}>
                {link.texto}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </nav>
  )
}

export default NavBar
