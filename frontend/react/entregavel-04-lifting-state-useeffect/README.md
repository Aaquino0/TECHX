# Lifting State Up e useEffect - Entregável 4

Gerenciador de tarefas onde o estado fica no App e é compartilhado com os componentes filhos por props.

## Como rodar

```
npm install
npm run dev
```

## Estrutura

```
src/
  App.jsx                 estado da lista de tarefas e as funções adicionar, alternar e remover
  components/
    Formulario.jsx        recebe a função onAdicionar por props
    Lista.jsx             recebe o array de tarefas e as funções onAlternar e onRemover
    Resumo.jsx            recebe total e pendentes (irmão da Lista, usa o mesmo estado)
    Cronometro.jsx        desafio: setInterval dentro do useEffect, com cleanup
```

- Exercício guiado: o estado da lista estava dentro do componente Lista. Subi para o App para que o Formulario e o Resumo também tenham acesso.
- useEffect no App: atualiza o título da aba com o número de tarefas pendentes (ex.: "2 tarefa(s) pendente(s)"). Roda só quando `pendentes` muda.
- Desafio: o Cronometro conta há quanto tempo a página está aberta. O `return () => clearInterval(intervalo)` limpa o timer quando o componente sai da tela. Dá para testar com o botão "Desligar cronômetro".

## Reflexão

Se eu omitir o array de dependências, o useEffect roda depois de toda renderização. No caso do cronômetro isso seria um problema, porque a cada segundo o estado muda, o componente renderiza de novo e um novo setInterval seria criado. Com `[]` ele roda só na primeira vez, e com `[pendentes]` roda só quando esse valor muda.

No lifting state up o estado fica no componente pai mais próximo dos filhos que precisam dele. Os dados descem do pai para os filhos por props (a lista vai para a Lista, os números vão para o Resumo), e os eventos sobem: o filho chama a função recebida por props (onAdicionar, onRemover) e quem altera o estado é o pai. Depois disso o pai renderiza de novo e todos os filhos recebem o valor atualizado.
