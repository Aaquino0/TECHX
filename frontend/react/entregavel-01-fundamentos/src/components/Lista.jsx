function Lista({ titulo, itens }) {
  return (
    <section className="lista">
      <h2>{titulo}</h2>
      <ul>
        {itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

export default Lista
