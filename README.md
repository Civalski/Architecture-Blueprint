# Architecture Blueprint & Checkup Tool 📐

Este repositório contém as especificações de arquitetura e a ferramenta de checkup visual para projetos de software.

## 🏗️ Estrutura do Repositório

- **`checkup-tool/`**: Aplicação Frontend principal (React + Flow).
- **`FOLDER_STRUCTURE.md`**: Documentação detalhada da estrutura de pastas planejada (Clean Architecture).
- **`INTEGRATION.ts`**: Documento de referência para a integração completa entre Front, Back e Banco de Dados.
- **`schema.prisma`**: Definições do banco de dados (Prisma).

## 🚀 Como Iniciar

Você pode rodar os comandos diretamente da raiz do projeto ou por dentro da pasta `checkup-tool`:

### 1. Instalação de Dependências
```bash
npm run install:all
```

### 2. Executando o Projeto
```bash
npm run dev
```
O aplicativo estará disponível em: [http://localhost:5173](http://localhost:5173)

Para mais detalhes sobre a ferramenta, consulte o [README interno](checkup-tool/README.md).

---

## 📅 Planejamento Arquitetural

O projeto segue os princípios de **Clean Architecture**, separando claramente as entidades de domínio, casos de uso e detalhes de infraestrutura. O sistema utiliza uma arquitetura baseada em **Plugins (Wings)** para facilitar a extensão de novos módulos de checkup sem modificar o núcleo da aplicação.
