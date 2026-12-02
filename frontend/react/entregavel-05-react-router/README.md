# React Router e SPA - Entregável 5

Catálogo de cursos com várias páginas usando React Router, sem recarregar o navegador.

## Como rodar

```
npm install
npm run dev
```

## Rotas

| Rota | Página |
|---|---|
| `/` | Home |
| `/cursos` | Listagem dos cursos |
| `/item/:id` | Detalhes do curso (rota dinâmica, desafio) |
| qualquer outra | Página não encontrada |

## Estrutura

```
src/
  App.jsx                BrowserRouter, Routes e Route
  dados.js               lista de cursos
  components/
    Layout.jsx           NavBar + Outlet + rodapé, usado por todas as rotas
    NavBar.jsx           fixa no topo, NavLink com classe de ativo, menu no celular
  pages/
    Home.jsx
    Listagem.jsx
    Detalhes.jsx         pega o id da URL com useParams
    NaoEncontrada.jsx
```

## HTML tradicional x SPA com React Router

No roteamento tradicional cada página é um arquivo .html diferente. Ao clicar num link, o navegador pede a página nova ao servidor e carrega tudo de novo, inclusive cabeçalho e rodapé que já estavam na tela.

Na SPA existe um único index.html. O React Router observa a URL e troca só o componente da página dentro do Outlet, sem pedir uma página nova ao servidor. A navegação fica mais rápida, o estado da aplicação não se perde e partes fixas como a NavBar não são recarregadas. Em troca, o servidor precisa ser configurado para sempre devolver o index.html (senão um link direto como /item/3 dá 404), e o JavaScript inicial é maior.
