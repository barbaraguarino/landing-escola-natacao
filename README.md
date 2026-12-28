# Maré Viva: landing page de uma escola de natação

Landing page de uma escola de natação **fictícia**, com aulas para bebês, crianças e adultos. É um projeto de portfólio para praticar **Next.js**, **React** e **TypeScript**.

> **Status:** em preparação. O repositório está configurado; o código da página ainda não foi criado (veja o [Roteiro](#roteiro)).

> **Aviso:** "Maré Viva" é um nome provisório e fictício. Os contatos e as pessoas citados na página também são fictícios.

## Funcionalidades previstas

- **Apresentação** com o botão "Agendar aula experimental"
- **Modalidades** na água e fora dela
- **Horários** por turma
- **Inclusão** e **estrutura** da escola
- **Dúvidas frequentes**
- **Contato** por link, sem backend
- Layout adaptado para celular e navegação acessível

## Tecnologias

- [Next.js](https://nextjs.org/) com [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- CSS Modules, sem biblioteca de estilo

O projeto usa o mínimo de dependências, com versões exatas e scripts de instalação bloqueados (`.npmrc`).

As versões e as instruções para instalar e rodar entram aqui quando o projeto Next.js for criado.

## Estrutura do projeto

```
landing-escola-natacao/
├── .claude/      configurações e travas do Claude Code
├── .github/      verificação automática dos PRs
├── docs/         conteúdo da página, status e decisões
├── .npmrc        proteções do npm
├── CLAUDE.md     regras de trabalho para o Claude
└── LICENSE
```

O conteúdo e a identidade visual estão em [`docs/conteudo.md`](docs/conteudo.md), o andamento em [`docs/STATUS.md`](docs/STATUS.md) e as escolhas técnicas em [`docs/decisions/`](docs/decisions/README.md).

## Fluxo de trabalho (Git Flow)

| Branch | Uso |
|---|---|
| `main` | Produção: só recebe versões prontas |
| `develop` | Integração das funcionalidades |
| `feature/*` | Uma branch por funcionalidade, criada a partir de `develop` (ex.: `feature/secao-horarios`) |
| `release/*` | Preparação de uma versão |
| `hotfix/*` | Correções urgentes a partir de `main` |

Cada funcionalidade tem uma **issue** no GitHub ligada à sua branch, e os commits são pequenos, com uma única mudança cada.

## Roteiro

1. **Base:** projeto Next.js com TypeScript
2. **Identidade visual:** cores, fontes e logo próprios
3. **Seções:** apresentação, modalidades, horários, inclusão, estrutura, dúvidas e contato
4. **Acabamento:** celular, acessibilidade e desempenho
5. **Publicação** em hospedagem gratuita

## Licença

Projeto público, sob a licença **MIT**. Veja o arquivo [`LICENSE`](LICENSE). Fotos e fontes de terceiros seguem as próprias licenças.
