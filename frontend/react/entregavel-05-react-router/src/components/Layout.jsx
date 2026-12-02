import { Outlet } from 'react-router-dom'
import NavBar from './NavBar'

function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-100">
      <NavBar />
      <main className="mx-auto w-full max-w-5xl flex-1 p-4 pt-24">
        <Outlet />
      </main>
      <footer className="p-4 text-center text-sm text-gray-500">TECHX - Frontend Faixas Azuis - 2026</footer>
    </div>
  )
}

export default Layout
