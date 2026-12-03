import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ThemeProvider from './contexts/ThemeProvider'
import FavoritosProvider from './contexts/FavoritosProvider'
import Layout from './components/Layout'
import Home from './pages/Home'
import Personagens from './pages/Personagens'
import Detalhes from './pages/Detalhes'
import Favoritos from './pages/Favoritos'
import Sobre from './pages/Sobre'
import NaoEncontrada from './pages/NaoEncontrada'

function App() {
  return (
    <ThemeProvider>
      <FavoritosProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="personagens" element={<Personagens />} />
              <Route path="personagem/:id" element={<Detalhes />} />
              <Route path="favoritos" element={<Favoritos />} />
              <Route path="sobre" element={<Sobre />} />
              <Route path="*" element={<NaoEncontrada />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FavoritosProvider>
    </ThemeProvider>
  )
}

export default App
