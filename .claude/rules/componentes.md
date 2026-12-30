---
paths:
  - "**/*.tsx"
  - "**/*.ts"
---

# Componentes e TypeScript

- Siga `docs/arquitetura.md`: um módulo por parte da página, importado de fora só pelo `index.ts`, e um módulo nunca importa outro. Os tipos comuns da escola ficam em `src/dominio/`.
- Cada componente com uma responsabilidade. Tela, regras e conteúdo em arquivos separados, criados só quando necessários.
- Só vira componente de cliente (`"use client"`) o que reage à pessoa ou usa o navegador.
- Sem `any` e sem `dangerouslySetInnerHTML`. Valide o que vem do `localStorage`.
- Nomes em português, exceto os exigidos pelas ferramentas.
- Nenhum texto visível dentro do componente: todo texto existe em português e inglês, no `textos.ts` do módulo.
- HTML semântico, navegação por teclado e texto alternativo nas imagens.
- Os textos seguem `docs/conteudo.md`. Mantenha na página o aviso de que o projeto é fictício.
- Não faça afirmações de saúde sem fonte confiável.
- Imagens e fontes só com licença que permita o uso, com a origem registrada em `docs/`.
- Poucos comentários, em português.
- Antes de usar uma API do Next.js, confira a documentação da versão instalada.
