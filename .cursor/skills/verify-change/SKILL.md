---
name: verify-change
description: Valida alterações no checkup-tool com lint e build, checklist manual e relatório pass/fail — sem implementar features novas. Use após receber um handoff de implementação ou quando o usuário pedir verificação isolada.
---

# Verificação (somente validar)

## Instruções

1. Entrada deve ser um **handoff** ou lista clara do que mudou; se faltar critérios de aceite, peça só o mínimo necessário.
2. Na raiz do repositório, execute:
   - `npm run lint --prefix checkup-tool`
   - `npm run build --prefix checkup-tool`
3. Se existir script `test` em `checkup-tool/package.json`, execute `npm run test --prefix checkup-tool` também (hoje pode não existir).
4. Smoke manual: siga os passos descritos no handoff; use browser/Playwright MCP só se necessário para UI.
5. **Proibido** implementar funcionalidade nova ou refatorar salvo correção mínima bloqueante **e** autorização explícita do usuário.

## Saída

Relatório estruturado:

- **PASS / FAIL** por lint, build, test (se houver), smoke manual
- Comandos rodados e trechos relevantes de erro (se FAIL)
- Lista objetiva do que o implementador deve corrigir (sem reescrever a solução)

## Evolução

Quando o projeto adicionar Vitest, Playwright ou outro gate, inclua o comando no passo 2 e documente no handoff de implementação.
