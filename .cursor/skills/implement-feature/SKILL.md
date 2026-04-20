---
name: implement-feature
description: Implementa uma única feature ou correção com escopo fechado no checkup-tool e encerra com handoff para verificação. Use quando o usuário pedir implementação, código novo ou bugfix — não use como sessão de testes completos ou revisão de PR.
---

# Implementação (escopo único)

## Instruções

1. Confirme mentalmente **um** objetivo; se o pedido misturar várias entregas, proponha fatiar ou peça prioridade — não implemente “tudo” sem limite.
2. Leia código existente nas camadas certas (ver regra `clean-architecture-frontend`).
3. Altere o mínimo necessário; não refatore arquivos não relacionados.
4. Se a API de uma biblioteca for incerta, use a skill `library-docs-context7` ou Context7 antes de codar.
5. **Não** substitua o agente de verificação: no máximo execute um smoke local rápido se útil; a bateria formal é outra sessão.

## Saída obrigatória

Ao terminar, inclua o bloco **Handoff** no formato de `AGENTS.md` (branch/commit, arquivos, comandos de validação, critérios de aceite, fora de escopo, riscos).
