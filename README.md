# Controle de Gastos

Aplicação de controle de gastos pessoais feita em React, criada como projeto de estudo e portfólio.

## Funcionalidades

- Adicionar um gasto com descrição, valor e autor
- Listar os gastos lançados
- Remover um gasto da lista
- Filtrar os lançamentos por autor
- Ver o total (em reais) e a quantidade de gastos, de acordo com o filtro selecionado

  <img width="613" height="275" alt="Screenshot 2026-11-17 at 16 14 28" src="https://github.com/user-attachments/assets/332446c9-e330-4b76-869b-6f16713d3a4c" />


## Tecnologias

- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) (Input, Button, Card e Select)

## Como rodar o projeto

Pré-requisito: ter o [Node.js](https://nodejs.org/) instalado.

```bash
# clonar o repositório
git clone https://github.com/rafaeljulioklug/estudo-react-controle-financeiro.git

# entrar na pasta do projeto
cd estudo-react-controle-financeiro

# instalar as dependências
npm install

# iniciar o servidor de desenvolvimento
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal.

## Como funciona

- Os gastos ficam guardados no estado do React (`useState`), então **os dados são perdidos ao recarregar a página**.
- A lista exibida é calculada a partir da lista completa e do autor selecionado no filtro, sem alterar os dados originais.

## Próximos passos

- [ ] Salvar os gastos (localStorage ou banco de dados)
- [ ] Editar um gasto já lançado
- [ ] Adicionar categorias
- [ ] Gerar um resumo por autor

## Autor

Feito por Rafael, como parte dos estudos de React.
