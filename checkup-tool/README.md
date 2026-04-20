# Architecture Checkup Tool 🏗️

Este é um projeto de ferramenta de checkup arquitetural visual, construído com **React**, **TypeScript**, **Vite** e **React Flow**.

A ferramenta permite visualizar e gerenciar o status de diferentes "alas" (wings) de um projeto de software (Segurança, Performance, Arquitetura, etc.) através de um diagrama interativo.

## 🚀 Como Iniciar

Siga os passos abaixo para rodar o projeto localmente:

### 1. Requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

### 2. Instalação de Dependências
Navegue até a pasta do projeto e instale as dependências:

```bash
cd checkup-tool
npm install
```

### 3. Executando o Projeto
Para iniciar o servidor de desenvolvimento:

```bash
npm run dev
```

O aplicativo estará disponível em: [http://localhost:5173](http://localhost:5173)

---

## 🛠️ Scripts Disponíveis

Dentro do diretório `checkup-tool`, você pode executar:

- `npm run dev`: Inicia o servidor de desenvolvimento do Vite.
- `npm run build`: Compila o projeto para produção (gera a pasta `dist`).
- `npm run preview`: Visualiza localmente a versão compilada de produção.
- `npm run lint`: Executa a verificação do ESLint para garantir a qualidade do código.

## 📁 Estrutura do Projeto

- `src/components/canvas`: Componentes do diagrama React Flow (nós e conexões).
- `src/store`: Gerenciamento de estado com Zustand.
- `src/domain`: Definições de tipos e regras de negócio.
- `src/infrastructure/api`: Camada de comunicação com API.

---

## 📄 Notas Adicionais

- O projeto utiliza os ícones da biblioteca **Lucide React**.
- A persistência de dados está preparada para integração via API conforme definido no arquivo `INTEGRATION.ts` na raiz do repositório.
- O esquema de banco de dados planejado pode ser encontrado em `schema.prisma`.
