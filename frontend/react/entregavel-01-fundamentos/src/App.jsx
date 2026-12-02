import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Lista from './components/Lista'

const tecnologias = [
  { id: 1, titulo: 'HTML', descricao: 'Estrutura das páginas e formulários.', nivel: 'Intermediário' },
  { id: 2, titulo: 'CSS', descricao: 'Estilização, flexbox e grid.', nivel: 'Intermediário' },
  { id: 3, titulo: 'JavaScript', descricao: 'DOM, eventos, arrays e consumo de APIs.', nivel: 'Básico' },
  { id: 4, titulo: 'React', descricao: 'Componentes, JSX e props.', nivel: 'Começando' },
]

const proximosEstudos = ['Tailwind CSS', 'useState e useEffect', 'React Router', 'Consumo de API no React', 'Deploy na Vercel']

function App() {
  return (
    <>
      <Header titulo="Minhas Tecnologias de Estudo" />

      <main className="conteudo">
        <div className="grade">
          {tecnologias.map((tec) => (
            <Card key={tec.id} titulo={tec.titulo} descricao={tec.descricao} nivel={tec.nivel} />
          ))}
        </div>

        <Lista titulo="Próximos estudos" itens={proximosEstudos} />
      </main>

      <Footer texto="TECHX - Frontend Faixas Azuis - 2026" />
    </>
  )
}

export default App
