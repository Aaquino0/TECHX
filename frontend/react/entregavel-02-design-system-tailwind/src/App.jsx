import Button from './components/Button'
import Badge from './components/Badge'
import Input from './components/Input'
import Card from './components/Card'
import Alert from './components/Alert'

const tecnologias = [
  { id: 1, titulo: 'HTML', descricao: 'Estrutura das páginas e formulários.', nivel: 'Intermediário', cor: 'verde' },
  { id: 2, titulo: 'CSS', descricao: 'Estilização, flexbox e grid.', nivel: 'Intermediário', cor: 'verde' },
  { id: 3, titulo: 'JavaScript', descricao: 'DOM, eventos, arrays e APIs.', nivel: 'Básico', cor: 'amarelo' },
  { id: 4, titulo: 'React', descricao: 'Componentes, JSX e props.', nivel: 'Começando', cor: 'azul' },
]

function Secao({ titulo, children }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 border-b pb-2 text-xl font-bold text-gray-800">{titulo}</h2>
      {children}
    </section>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-blue-900 p-6 text-center text-white">
        <h1 className="text-2xl font-bold">Biblioteca de Componentes</h1>
        <p className="text-blue-200">React + Tailwind CSS</p>
      </header>

      <main className="mx-auto max-w-4xl p-6">
        <Secao titulo="Button">
          <div className="flex flex-wrap gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="primary" size="sm">Pequeno</Button>
            <Button variant="primary" size="lg">Grande</Button>
          </div>
        </Secao>

        <Secao titulo="Badge">
          <div className="flex flex-wrap gap-3">
            <Badge cor="azul">Novo</Badge>
            <Badge cor="verde">Concluído</Badge>
            <Badge cor="amarelo">Em andamento</Badge>
            <Badge>Arquivado</Badge>
          </div>
        </Secao>

        <Secao titulo="Input">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Nome" placeholder="Digite seu nome" />
            <Input label="E-mail" type="email" placeholder="email@exemplo.com" erro="E-mail inválido" />
          </div>
        </Secao>

        <Secao titulo="Card (refeito da semana anterior)">
          <div className="grid gap-4 sm:grid-cols-2">
            {tecnologias.map((tec) => (
              <Card key={tec.id} titulo={tec.titulo} descricao={tec.descricao} nivel={tec.nivel} cor={tec.cor} />
            ))}
          </div>
        </Secao>

        <Secao titulo="Alert (desafio)">
          <div className="flex flex-col gap-3">
            <Alert variant="success">Cadastro realizado.</Alert>
            <Alert variant="error">Não foi possível salvar os dados.</Alert>
            <Alert variant="warning">Seu plano vence em 3 dias.</Alert>
          </div>
        </Secao>
      </main>
    </div>
  )
}

export default App
