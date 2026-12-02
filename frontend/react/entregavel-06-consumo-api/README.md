# Consumo de API Pública - Entregável 6

Buscador de Pokémon usando a PokéAPI (https://pokeapi.co), com estados de carregando, erro, não encontrado e sucesso.

## Como rodar

```
npm install
npm run dev
```

## Estrutura

```
src/
  services/pokeapi.js       função buscarPokemon com fetch, async/await e checagem do response.ok
  components/PokemonCard.jsx
  App.jsx                   formulário de busca e os estados da tela
```

- Exercício guiado: ao abrir a página, uma função async dentro do useEffect carrega o Pikachu (#25).
- A busca é feita no submit do formulário, não no useEffect, porque depende do clique do usuário.
- Estados: `loading` (spinner), `error` (falha de conexão ou erro do servidor), `success` (card com os dados) e `not-found` (desafio).
- Desafio: quando a API devolve 404, aparece uma tela de "Pokémon não encontrado" com o botão Limpar, que reseta a busca.

## Reflexão

O useEffect é o lugar certo para buscar dados quando a página abre porque ele roda depois que o componente aparece na tela. Se eu chamasse o fetch direto no corpo do componente, ele rodaria a cada renderização, e como a resposta altera o estado, isso viraria um loop de requisições. Com o array de dependências vazio a chamada acontece uma vez só.

O fetch só cai no catch quando a requisição nem chega a acontecer, por exemplo sem internet. Um 404 ou 500 é uma resposta válida para ele, então preciso checar `response.ok` e lançar o erro eu mesmo. No código, o 404 vira um erro específico (NaoEncontradoError) para mostrar a tela de não encontrado, e os outros status viram um erro comum. O try/catch no App pega os dois casos e mostra a mensagem certa, sem a aplicação quebrar.
