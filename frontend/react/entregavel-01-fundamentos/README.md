# Fundamentos de React e Componentes - Entregável 1

Primeira aplicação em React, criada com Vite. Mostra as tecnologias que estou estudando em cards e uma lista com os próximos estudos.

## Como rodar

```
npm install
npm run dev
```

## Estrutura

```
src/
  components/
    Header.jsx   título da página
    Footer.jsx   rodapé, recebe o texto por props
    Card.jsx     recebe titulo, descricao e nivel por props
    Lista.jsx    recebe um array de strings e monta a <ul> com .map()
  App.jsx        junta tudo, usando Fragment como elemento raiz
```

## Abordagem imperativa x declarativa e Virtual DOM

Na abordagem imperativa, com JavaScript puro, eu digo passo a passo o que fazer no DOM: pegar o elemento com querySelector, criar o li, colocar o texto, dar appendChild, e lembrar de atualizar tudo de novo quando o dado mudar. No React a abordagem é declarativa: eu descrevo como a tela deve ficar a partir dos dados (props e estado) e o React cuida de atualizar o DOM.

O Virtual DOM é uma cópia da tela em memória. Quando algo muda, o React monta a nova versão, compara com a anterior e aplica no DOM real só o que mudou. Mexer no DOM real é a parte cara, então fazer poucas alterações, e de uma vez, deixa a página mais rápida.
