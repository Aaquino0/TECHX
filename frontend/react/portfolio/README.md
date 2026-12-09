# Portfólio - Alan Aquino

Portfólio pessoal feito em React, com as páginas de início, projetos e sobre. A página de projetos mostra as soluções que desenvolvi no trabalho e lista meus repositórios usando a API pública do GitHub.

**Deploy:** https://alan-aquino-portfolio.vercel.app

## Prints

### Desktop

![Início](docs/prints/desktop-inicio.png)
![Projetos](docs/prints/desktop-projetos.png)
![Sobre](docs/prints/desktop-sobre.png)
![Modo escuro](docs/prints/desktop-modo-escuro.png)

### Mobile

<img src="docs/prints/mobile-inicio.png" width="260"> <img src="docs/prints/mobile-projetos.png" width="260">

## Funcionalidades

- Navegação entre páginas com React Router (Início, Projetos, Sobre e página 404)
- Repositórios carregados da API do GitHub, com mensagem de carregamento e de erro
- Tema claro e escuro com Context API, salvo no localStorage
- Layout responsivo com Tailwind CSS

## Tecnologias

- React 19 + Vite
- Tailwind CSS
- React Router
- API pública do GitHub
- Vercel (deploy)

## Estrutura

```
src/
  components/   Button, Card, Header, Footer, Layout
  pages/        Home, Projetos, Sobre, NaoEncontrada
  services/     api.js (chamada à API do GitHub)
  contexts/     ThemeContext e ThemeProvider (tema claro/escuro)
  hooks/        useTema
  data/         projetos.js (projetos e habilidades)
```

## Como rodar

```bash
npm install
npm run dev
```

Para gerar a versão de produção:

```bash
npm run build
```

## Deploy

Publicado na Vercel com a pasta `frontend/react/portfolio` como diretório raiz. O arquivo `vercel.json` redireciona todas as rotas para o `index.html`, para que links diretos como `/projetos` não deem erro 404. Para a Netlify existe o arquivo `public/_redirects` com a mesma regra.

## Reflexões

**Qual a importância de separar as páginas (pages) dos componentes reutilizáveis (components) e da lógica de API (services) em um projeto React que está crescendo?**

Cada pasta tem uma função. As páginas montam a tela, os componentes são as peças que se repetem (o mesmo `Card` mostra os projetos e os repositórios) e o `services` guarda a comunicação com a API. Assim, se a API mudar, só o `api.js` é alterado, e um ajuste no visual do `Card` vale para o site inteiro. Fica mais fácil encontrar as coisas e mexer em uma parte sem quebrar outra.

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor? Por que o README é a primeira coisa que um recrutador lê?**

Um projeto publicado mostra que o código funciona de verdade, e não só na minha máquina. O README é a porta de entrada do repositório: em poucos segundos o recrutador entende o que o projeto faz, quais tecnologias usei e como testar, sem precisar abrir o código. Um projeto sem README passa a impressão de trabalho inacabado.
