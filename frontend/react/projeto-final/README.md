# Multiverso Explorer - Projeto Final

Aplicação React para pesquisar os personagens da série Rick and Morty: listagem com busca por nome, filtro por status e paginação, página de detalhes com os episódios em que o personagem aparece, lista de favoritos e tema claro/escuro. Os dados vêm da [Rick and Morty API](https://rickandmortyapi.com).

Projeto final da disciplina Desenvolvimento de Interfaces Dinâmicas e Reativas (TECHX - Frontend Faixas Azuis). Cobre os Entregáveis 7 (entrega parcial) e 8 (deploy e documentação).

**Deploy:** https://multiverso-explorer.vercel.app

## Prints

### Desktop

![Home](docs/prints/desktop-home.png)
![Personagens](docs/prints/desktop-personagens.png)
![Detalhes](docs/prints/desktop-detalhes.png)
![Modo escuro](docs/prints/desktop-modo-escuro.png)

### Mobile

<p>
  <img src="docs/prints/mobile-home.png" alt="Home no celular" width="250" />
  <img src="docs/prints/mobile-personagens.png" alt="Personagens no celular" width="250" />
  <img src="docs/prints/mobile-detalhes.png" alt="Detalhes no celular" width="250" />
</p>

## Funcionalidades

- Home com destaque e alguns personagens
- Listagem com busca por nome, filtro por status (vivo, morto, desconhecido) e paginação. A busca fica na URL (`/personagens?nome=rick&status=alive&pagina=2`), então dá para compartilhar o link
- Página de detalhes em rota dinâmica (`/personagem/:id`) com informações e lista de episódios
- Favoritos com estrela no card, salvos no localStorage
- Tema claro/escuro com Context API, salvo no localStorage
- Estados de carregando, erro de conexão e "nada encontrado" (404 da API) com botão para limpar a busca
- Menu responsivo (vira botão "Menu" no celular) e página 404 para rotas que não existem

## Tecnologias

- React 19 + Vite
- Tailwind CSS
- React Router
- Context API
- Rick and Morty API (pública, não precisa de chave)

## Estrutura de pastas

```
src/
  components/   peças reutilizáveis: Button, Card, StatusBadge, Paginacao, Header, Footer, Layout, EstadoRequisicao
  pages/        uma por rota: Home, Personagens, Detalhes, Favoritos, Sobre, NaoEncontrada
  services/     api.js, todas as chamadas à API e o tratamento do response.ok / 404
  contexts/     ThemeContext e FavoritosContext, com os Providers
  hooks/        useApi (estado da requisição), useTema e useFavoritos
```

## Como rodar localmente

Precisa do Node.js 18 ou mais novo.

```
git clone https://github.com/Aaquino0/TECHX.git
cd TECHX/frontend/react/projeto-final
npm install
npm run dev
```

Para gerar a versão de produção: `npm run build` (o resultado fica em `dist/`).

## Deploy

Publicado na Vercel, com Root Directory `frontend/react/projeto-final` e preset Vite. O `vercel.json` redireciona todas as rotas para o `index.html` (SPA fallback), assim um link direto como `/personagem/1` não dá 404. Para a Netlify o mesmo papel é feito pelo arquivo `public/_redirects`.

## Reflexões

### Entregável 7 - por que separar pages, components e services

Quando o projeto cresce, misturar tudo no mesmo lugar deixa difícil achar e mudar as coisas. Separando, cada pasta tem uma responsabilidade: `pages` monta as telas de cada rota, `components` guarda as peças que se repetem (o Card é usado na Home, na listagem e nos favoritos) e `services` concentra a comunicação com a API.

Na prática isso ajudou: o tratamento de erro do fetch está só no `api.js`, então se a API mudar de endereço ou de formato eu altero um arquivo só, e as páginas nem ficam sabendo. Também fica mais fácil dividir o trabalho com outras pessoas e testar cada parte separada.

### Entregável 8 - projeto publicado e README no portfólio

Um projeto publicado mostra que eu consigo levar uma aplicação até o fim, incluindo build, configuração de rotas no servidor e deploy, e não só fazer exercícios que rodam na minha máquina. Quem avalia consegue abrir o link e usar em segundos, sem instalar nada.

O README é a primeira coisa que aparece ao abrir o repositório, e o recrutador normalmente tem pouco tempo. Em poucos segundos ele precisa entender o que o projeto faz, ver como ficou (por isso os prints), quais tecnologias usei e como rodar. Um README organizado também mostra cuidado com documentação, que é parte do trabalho em equipe.
