import { useEffect, useState } from 'react'

function Cronometro() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const intervalo = setInterval(() => {
      setSegundos((atual) => atual + 1)
    }, 1000)

    return () => clearInterval(intervalo)
  }, [])

  const minutos = Math.floor(segundos / 60)
  const resto = String(segundos % 60).padStart(2, '0')

  return (
    <p className="text-sm text-gray-500">
      Página aberta há {minutos}:{resto}
    </p>
  )
}

export default Cronometro
