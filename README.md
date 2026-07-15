# 📚 Catálogo de Livros - React + TypeScript

![Preview do Projeto](./src/assets/hero.png)

Uma aplicação de gerenciamento de livros desenvolvida em **React** com **TypeScript**, focada em aplicar tipagem estática, organização de componentes e integração real com uma API externa via **crudcrud.com**.

## 🚀 Funcionalidades

- **Listar Livros:** Busca e exibição dos livros cadastrados diretamente da API.
- **Adicionar Livro:** Cadastro de título, autor e status ("Lido" / "Não lido") via formulário.
- **Remover Livro:** Exclusão de um livro específico com requisição `DELETE`.
- **Atualizar Status:** Botão "Marcar como Lido" que atualiza o status do livro na API via `PUT`.
- **Tratamento de Erros:** Todas as requisições (`GET`, `POST`, `PUT`, `DELETE`) possuem tratamento de falhas.

## 🛠️ Tecnologias Utilizadas

- **React 19** (Biblioteca principal)
- **TypeScript** (Tipagem estática de dados, props e eventos)
- **Vite** (Ferramenta de build de alta performance)
- **Axios** (Cliente HTTP para integração com a API)
- **Hooks:** `useState`, `useEffect`
- **crudcrud.com** (API REST temporária utilizada como backend)

## 🧠 Conceitos Aplicados

Este projeto foi desenvolvido como parte de uma prática de React com TypeScript, atendendo aos seguintes requisitos técnicos:

1.  **Tipagem de Dados:** Definição do `type Book` (`_id`, `title`, `author`, `status`), utilizado em estados, props e retornos de requisições.
2.  **Componentização:** Separação em `BookList`, `BookForm` e `BookItem`, cada um com responsabilidade única.
3.  **Integração com API Real:** Requisições `GET`, `POST`, `PUT` e `DELETE` feitas com Axios, incluindo tipagem genérica das respostas (`axios.get<Book[]>`, `axios.post<Book>`, etc.).
4.  **Manipulação de Eventos Tipados:** Uso de `React.FormEvent<HTMLFormElement>` no envio do formulário.
5.  **Imutabilidade:** Atualização de estado através de métodos imutáveis (`.filter`, `.map`, spread `...`), incluindo remoção do campo `_id` do corpo da requisição `PUT` antes de enviá-la à API.

## 💻 Instruções para rodar o projeto localmente

Siga os passos abaixo para configurar o ambiente em sua máquina:

1. **Clone este repositório:**
 ```git clone https://github.com/LeooSeixas/EBAC-M21-React-TypeScript.git```

2. **Acesse a pasta do projeto:**
 ```cd EBAC-M21-React-TypeScript```

3. **Instalar as dependências:**
 ```npm install```

4. **Executar a aplicação:**
 ```npm run dev```

5. **Acessar no navegador:**
 O Vite geralmente abrirá o projeto em http://localhost:5173.

> ⚠️ **Observação:** a URL da API utilizada em `src/App.tsx` é gerada pelo serviço [crudcrud.com](https://crudcrud.com) e expira após alguns dias. Para rodar o projeto com dados próprios, gere uma nova URL no site e substitua a constante `API_URL`.

Desenvolvido por Leonardo Seixas - Estudo de React com TypeScript.
