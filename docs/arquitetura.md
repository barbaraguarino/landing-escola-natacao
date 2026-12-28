# Arquitetura

Estrutura planejada. Este arquivo é atualizado conforme o código é criado.

```
src/
├── app/                  rotas (/ e /en), layout, metadados e CSS global
├── secoes/               uma pasta por seção da página
│   └── horarios/
│       ├── Horarios.tsx
│       └── CartaoDeTurma.tsx
├── componentes/          peças reutilizáveis (botão, cartão, título)
├── preferencias/         tema, tamanho da letra e contraste
└── conteudo/             dados, textos, tipos e funções puras
    ├── textos/           pt.ts e en.ts, com o mesmo tipo
    ├── horarios.ts
    └── horarios.test.ts
testes/
└── integracao/           testes das páginas geradas pelo build
```

## Responsabilidades

| Pasta | Faz | Não faz |
|---|---|---|
| `app/` | Escolhe o idioma, monta a página e entrega dados e textos a cada seção | Guardar textos ou regras |
| `secoes/` | Mostra uma parte da página com o que recebe por propriedades | Importar outra seção, buscar dados ou escolher o idioma |
| `componentes/` | Peças visuais genéricas | Conhecer natação, horários ou contatos |
| `preferencias/` | Guarda as escolhas no navegador e as aplica à página | Conhecer as seções |
| `conteudo/` | Dados, textos, tipos e funções puras | Importar React ou CSS |

## Regras

- **Direção das dependências:** `app` usa todas as outras; `secoes` usa `componentes` e os tipos de `conteudo`; `preferencias` usa `componentes`. Nunca o contrário.
- **Encapsulamento:** o que é usado só por uma seção fica na pasta dela.
- **Reaproveitamento:** uma peça vai para `componentes/` quando a segunda seção precisar dela, não antes.
- **Idiomas:** nenhum texto visível fica escrito dentro de um componente. Todo texto existe em `pt.ts` e `en.ts`.
- **Cores e tamanhos:** cores só pelas variáveis com nome de função (`fundo`, `texto`, `destaque`) e letras em medidas relativas.
- **JavaScript no navegador:** só onde houver interação. O resto é HTML gerado no build.
- **Nomes:** em português, no código e nos arquivos, exceto os exigidos pelas ferramentas.

## Testes

| Tipo | O que verifica | Ferramenta |
|---|---|---|
| Unidade | Horário válido, faixa etária coerente, contraste de cada par de cores nos temas e regras de `preferencias/` | `node:test`, que já vem no Node.js |
| Integração | As páginas geradas: mesmas seções nos dois idiomas, idioma declarado, horários certos, links do menu e aviso de projeto fictício | `node:test`, lendo o HTML do build |
| Navegador | Menu, perguntas frequentes, preferências, teclado, zoom e leitor de tela | Manual no início; Playwright, se valer a dependência |

O teste de unidade fica ao lado do arquivo testado. Todo erro corrigido ganha um teste.
