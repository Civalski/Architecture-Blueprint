---
name: library-docs-context7
description: Obtém documentação atual de bibliotecas e ferramentas via MCP Context7 antes de usar APIs incertas. Use quando implementar com React, Vite, TypeScript, ESLint, React Flow, Zustand ou outra dependência e houver dúvida de sintaxe, comportamento ou breaking changes.
---

# Documentação via Context7

## Instruções

1. Identifique a biblioteca e o tópico (ex.: “React 19 use”, “Vite env”, “React Flow custom node”).
2. **Antes de chamar a tool:** leia o schema/descritor da tool Context7 exposto pelo Cursor (MCP) para usar parâmetros corretos.
3. Consulte a documentação; cite ou siga o que a doc oficial indica — não presuma APIs de treinamento desatualizado.
4. Se Context7 não cobrir o caso, diga explicitamente e sugira leitura de fonte no repo ou issue tracker — não invente assinaturas.

## Quando não usar

- Lógica de negócio interna do app
- Decisões de produto ou arquitetura sem necessidade de API externa
- Refatoração que não depende de doc de terceiros
