import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ThemeProvider from './contexts/ThemeProvider'
import Layout from './components/Layout'
import Home from './pages/Home'
import Projetos from './pages/Projetos'
import Sobre from './pages/Sobre'
import NaoEncontrada from './pages/NaoEncontrada'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="projetos" element={<Projetos />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
