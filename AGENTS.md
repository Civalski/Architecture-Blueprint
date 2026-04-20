# Protocolo multi-agente (harness)

Este repositório assume **uma especialidade por sessão de agente**. Misturar implementação, QA amplo e refatoração não relacionada na mesma conversa reduz qualidade e aumenta retrabalho.

## Papéis

| Papel | Responsabilidade | O que não fazer |
|-------|------------------|-----------------|
| **Implementação** | Entregar o pedido com código mínimo e alinhado às regras do projeto | Expandir escopo, “aproveitar” para testes E2E completos ou redesign |
| **Verificação** | `npm run lint` e `npm run build` em `checkup-tool`, checklist manual acordado | Implementar features novas; refatorar salvo correção mínima bloqueante explícita |
| **Documentação (MCP)** | Atualizar suposições sobre APIs de bibliotecas (ex.: Context7) quando houver dúvida real | Usar MCP para decisão de produto ou arquitetura macro sem pedido |

## Ordem sugerida

1. **Chat A (implementação):** pedido com escopo fechado + critérios de aceite.
2. **Chat B (verificação):** apenas o handoff do Chat A — sem novos requisitos.
3. Se falhar: novo chat de implementação com **somente** o relatório objetivo do verificador.

## Template de handoff (copiar para o próximo chat)

```markdown
## Handoff

- **Branch / commit:** (ou “working tree local”)
- **Escopo:** (uma frase)
- **Arquivos alterados:**
  - `path/...`
- **Como validar:**
  - `npm run lint --prefix checkup-tool`
  - `npm run build --prefix checkup-tool`
  - (smoke manual: …)
- **Critérios de aceite:** (bullet list)
- **Fora de escopo:** (o verificador não deve pedir isso)
- **Riscos / débito consciente:** (se houver)
```

## Comandos padrão (`checkup-tool`)

Na raiz do repositório:

- `npm run lint` — ESLint do app
- `npm run build` — `tsc -b` + build Vite

## Skills do projeto

Use no Composer/Agent conforme o papel:

- `.cursor/skills/implement-feature` — implementar
- `.cursor/skills/verify-change` — validar
- `.cursor/skills/library-docs-context7` — consulta de docs via Context7 quando necessário
