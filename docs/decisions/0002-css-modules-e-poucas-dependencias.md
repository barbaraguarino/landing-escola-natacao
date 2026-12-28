# ADR-0002: CSS Modules e poucas dependências

- Data: 2026-12-28
- Status: aceita

## Contexto

Cada pacote do npm aumenta a exposição a ataques à cadeia de dependências, e a autora prefere evitar bibliotecas.

## Decisão

Usar CSS Modules para o estilo e só as dependências essenciais do Next.js. Versões exatas e scripts de instalação bloqueados no `.npmrc`.

## Justificativa

CSS Modules já vem no Next.js, usa CSS comum e limita cada estilo ao seu componente.

## Alternativas consideradas

- Tailwind CSS: comum em projetos Next.js, mas adiciona dependências
- CSS global único: sem dependências, mas com mais risco de conflito entre estilos

## Consequências

Ícones, animações e componentes são feitos no projeto. O risco diminui, mas não desaparece: o Next.js e o React também vêm do npm. Se um pacote precisar de script de instalação, a exceção deve ser avaliada.
