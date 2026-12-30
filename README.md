# Compasso: landing page de uma escola de natação, lutas e treino

Landing page de uma escola **fictícia** de natação, lutas e preparação física, com aulas de bebês a idosos. É um projeto de portfólio para praticar **Next.js**, **React** e **TypeScript**.

> **Status:** em desenvolvimento. A base do projeto está pronta; as seções da página ainda não foram criadas (veja o [Roteiro](#roteiro)).

> **Aviso:** "Compasso" é um nome fictício. O local e os contatos da página também são fictícios, e as fotos são de banco de imagens.

## Funcionalidades previstas

- **Apresentação** com o botão "Ver horários"
- **Modalidades** na água e fora dela
- **Horários** por turma, com filtro por público e por modalidade
- **Onde fica**, com foto e mapa ilustrativos
- **Dúvidas frequentes**
- **Contato** por WhatsApp e e-mail, sem backend
- **Português e inglês**
- **Temas** claro, escuro e automático
- **Acessibilidade visual:** alto contraste, zoom do navegador, pausa das animações, teclado e leitor de tela
- Layout adaptado para celular

## Tecnologias

- [Next.js](https://nextjs.org/) 16 com [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/) 7
- [Tailwind CSS](https://tailwindcss.com/) 4

O projeto usa o mínimo de dependências, com versões exatas e scripts de instalação bloqueados (`.npmrc`).

## Como rodar

Precisa do [Node.js](https://nodejs.org/) 20.9 ou mais novo (desenvolvido com o 26).

```bash
npm ci
npm run dev
```

A página abre em `http://localhost:3000`, e a versão em inglês em `http://localhost:3000/en`.

| Comando | Faz |
|---|---|
| `npm run tipos` | Verifica os tipos |
| `npm run build` | Gera a página estática na pasta `out/` |

## Estrutura do projeto

```
landing-escola-natacao/
├── .claude/      configurações e travas do Claude Code
├── .github/      verificação automática dos PRs
├── docs/         backlog, conteúdo da página, status e decisões
├── src/          código da página
├── .npmrc        proteções do npm
├── CLAUDE.md     regras de trabalho para o Claude
└── LICENSE
```

O conteúdo e a identidade visual estão em [`docs/conteudo.md`](docs/conteudo.md), o andamento em [`docs/STATUS.md`](docs/STATUS.md) e as escolhas técnicas em [`docs/decisoes.md`](docs/decisoes.md).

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

O passo a passo está em [`docs/backlog.md`](docs/backlog.md), em três fases: base, seções da página, e acabamento com publicação.

## Licença

Projeto público, sob a licença **MIT**. Veja o arquivo [`LICENSE`](LICENSE). Fotos e fontes de terceiros seguem as próprias licenças.
