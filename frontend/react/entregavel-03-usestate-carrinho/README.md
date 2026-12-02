# Interatividade e useState - Entregável 3

Carrinho de compras simples com estado gerenciado pelo useState e estilizado com Tailwind.

## Como rodar

```
npm install
npm run dev
```

## O que tem

- Contador com useState (exercício guiado). Tem um console.log para ver no console que o componente renderiza de novo a cada clique.
- Lista de produtos com botão Adicionar. O botão fica verde e mostra "Adicionado!" por 1 segundo ao clicar.
- Carrinho com adicionar (se o produto já está no carrinho, aumenta a quantidade), remover e cálculo do total.
- Checkout (desafio): se o nome estiver vazio, o campo fica com borda vermelha e aparece a mensagem de erro.

```
src/
  components/
    Contador.jsx
    ListaProdutos.jsx
    Carrinho.jsx
    Checkout.jsx
  utils/
    formatarPreco.js   formata o valor em reais (R$ 1.234,56)
  App.jsx          guarda o estado do carrinho e as funções adicionar e remover
```

## Por que não mutar o estado diretamente

Se eu fizer `carrinho.push(item)`, o array continua sendo o mesmo objeto na memória, só com um item a mais. O React compara o estado antigo com o novo pela referência, vê que é o mesmo array e não renderiza de novo, então a tela não atualiza. Além disso, a função setCarrinho nem foi chamada.

Com `[...carrinho, item]` eu crio um array novo, copiando os itens antigos e colocando o novo no final. Passando esse array novo para setCarrinho, o React percebe que mudou e atualiza a tela. O mesmo vale para objetos: para mudar a quantidade uso `{ ...item, quantidade: item.quantidade + 1 }` em vez de alterar o item que já está no estado.
