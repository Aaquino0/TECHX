function Card({ titulo, descricao, nivel }) {
  return (
    <div className="card">
      <h2>{titulo}</h2>
      <p>{descricao}</p>
      <span className="nivel">Nível: {nivel}</span>
    </div>
  )
}

export default Card
