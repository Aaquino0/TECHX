# Design System com Tailwind - Entregável 2

Biblioteca de componentes reutilizáveis estilizados com Tailwind CSS. As variações de cada componente vêm por props.

## Como rodar

```
npm install
npm run dev
```

## Componentes

```
src/components/
  Button.jsx   variant (primary, secondary, danger, outline) e size (sm, md, lg)
  Badge.jsx    cor (azul, verde, amarelo, cinza)
  Input.jsx    label, placeholder, type e erro (borda vermelha + mensagem)
  Card.jsx     Card da semana anterior refeito com Tailwind, usando o Badge
  Alert.jsx    desafio: variant success, error e warning
```

O Tailwind está configurado no `tailwind.config.js` com o `content` apontando para `./src/**/*.{js,jsx}`, e as diretivas estão no `index.css`, importado no `main.jsx`.

As classes de cada variação ficam num objeto (ex.: `variantes[variant]`) em vez de montar o nome com template literal tipo `bg-${cor}-500`, porque o Tailwind só gera as classes que encontra escritas por completo no código.

## Tailwind x CSS tradicional na componentização

Vantagens: o estilo fica junto do componente, então quando reaproveito o Button ele já vem pronto, sem depender de um arquivo .css separado. Não preciso ficar inventando nome de classe, e o padrão de espaçamento e cores fica igual em todo o projeto. No build só entram as classes que foram usadas.

Desvantagens: o JSX fica cheio de classes e mais difícil de ler. No começo precisa decorar os nomes das classes, e estilo repetido precisa virar componente, senão a mesma lista de classes fica copiada em vários lugares.
