# RecipeMundi

Aplicacao web de livro de receitas desenvolvida para o Checkpoint 05 da disciplina de Responsive Web Development.

## Objetivo

Exibir e navegar por receitas culinarias organizadas por categoria, com dados vindos de um arquivo JSON local e interface inspirada no portfolio de referencia.

## Tecnologias

- Vite
- React + TypeScript
- Tailwind CSS
- React Router DOM
- React Hook Form

## Como executar

```bash
npm install
npm run dev
```

Para gerar build de producao:

```bash
npm run build
```

## Estrutura de pastas

- `src/components`: componentes reutilizaveis da interface
- `src/pages`: paginas da aplicacao
- `src/context`: gerenciamento de estado com contexto
- `src/data`: dados auxiliares de categorias
- `src/types`: tipagens TypeScript
- `public/data/receitas.json`: base local de receitas

## Funcionalidades entregues

- Listagem de receitas por categoria
- Pagina de categorias
- Rota dinamica de categoria (`/categorias/:categoriaSlug`)
- Rota dinamica de detalhes da receita (`/receitas/:id`)
- Carregamento dinamico de dados com `fetch` + `useEffect`
- Compartilhamento de estado com `useContext`
- Formularios de login e sugestao de receita
- Validacao com React Hook Form no formulario de sugestao
- Layout responsivo com Tailwind CSS

## Integrantes

- Integrante 1 - Alan Christopher Gonzaga Miranda - RM567033
