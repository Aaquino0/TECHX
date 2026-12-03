import { useEffect, useState } from 'react'
import { FavoritosContext } from './FavoritosContext'

function lerFavoritos() {
  try {
    return JSON.parse(localStorage.getItem('favoritos')) || []
  } catch {
    return []
  }
}

function FavoritosProvider({ children }) {
  const [favoritos, setFavoritos] = useState(lerFavoritos)

  useEffect(() => {
    localStorage.setItem('favoritos', JSON.stringify(favoritos))
  }, [favoritos])

  function ehFavorito(id) {
    return favoritos.some((personagem) => personagem.id === id)
  }

  function alternarFavorito(personagem) {
    if (ehFavorito(personagem.id)) {
      setFavoritos(favoritos.filter((item) => item.id !== personagem.id))
    } else {
      const { id, name, image, status, species } = personagem
      setFavoritos([...favoritos, { id, name, image, status, species }])
    }
  }

  return (
    <FavoritosContext.Provider value={{ favoritos, ehFavorito, alternarFavorito }}>
      {children}
    </FavoritosContext.Provider>
  )
}

export default FavoritosProvider
