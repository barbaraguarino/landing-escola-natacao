# Landing page Compasso

Landing page de uma escola de natação fictícia, para portfólio. As regras gerais (idioma, "Aprovo", links e forma de trabalhar) ficam no `CLAUDE.md` global da usuária e não se repetem aqui.

## Onde está cada coisa

- `docs/STATUS.md`: estado atual e próximos passos. Leia no início e atualize ao terminar uma tarefa.
- `docs/backlog.md`: passo a passo do projeto. A issue só é criada quando o item vai começar; atualize a situação no mesmo PR.
- `docs/decisoes.md`: todas as decisões, em um arquivo só. Leia antes de propor algo grande. Registre apenas o que muda o projeto e tinha alternativa real, em poucas linhas; não crie um arquivo por decisão.
- `docs/conteudo.md`: fonte dos textos, modalidades e horários.
- `docs/arquitetura.md`: módulos, camadas, direção das dependências e regras para código testável. Siga ao criar ou mover arquivos.
- `.claude/rules/`: regras que só carregam ao mexer nos arquivos de cada área.

## Stack

- Next.js, React e TypeScript, com Tailwind CSS.
- Português em `/` e inglês em `/en`, temas claro, escuro e alto contraste, com meta na WCAG 2.2 AA.
- Página estática, sem backend. Se algo exigir servidor, avise antes.

## Comandos

- `npm ci`: instala as versões travadas.
- `npm run dev`: servidor de desenvolvimento em `http://localhost:3000`.
- `npm run importacoes`: confere as regras de importação entre as pastas de `src/`.
- `npm run tipos`: verificação de tipos.
- `npm run build`: gera a página estática em `out/`.

Cada PR roda `importacoes`, `tipos` e `build` sozinho (`.github/workflows/verificar-codigo.yml`). Não há comando de testes ainda. Registre aqui só comandos que existem no `package.json`.

A documentação da versão instalada do Next.js fica em `node_modules/next/dist/docs/`.

## Dependências

- Só o essencial: Next.js, React, TypeScript, os tipos e Tailwind CSS. Para propor outra, explique por que o CSS, o navegador ou o Next.js não resolvem.
- Versões exatas, com o `package-lock.json` no repositório. Para instalar o que já está definido, use `npm ci`.
- O `.npmrc` bloqueia scripts de instalação dos pacotes. Não desative isso sem o sim da usuária.
- Antes de adicionar ou atualizar um pacote, confira o nome, a origem, a licença e se há alerta de segurança.

## Divisão entre os chats

- O chat gerente planeja, cria a issue e a branch e confere o PR.
- Cada chat de tarefa faz um único item do backlog.
- O que vale para todos fica nos documentos, não na conversa.
- Quem mescla é a usuária.

## Git e issues

- Git Flow: `main`, `develop`, `feature/*`, `release/*`, `hotfix/*`. Nunca desenvolva direto em `main` nem em `develop`. A única exceção é o commit inicial de configuração.
- Commits pequenos, com um único assunto cada.
- Todo trabalho tem uma issue. Crie a branch por ela: `gh issue develop N --name feature/... --base develop --checkout`.
- Leia issues e PRs só por este script, que mostra apenas o que é da autora (os comandos `gh` equivalentes ficam bloqueados):
  - `bash .claude/scripts/github-leitura.sh listar issue|pr [--state open|closed|all]`
  - `bash .claude/scripts/github-leitura.sh ler issue|pr N`
- O PR vai contra `develop`, com as seções "Closes #N", "O que mudou" e "Pendente".
- Depois que a usuária mesclar, feche a issue com um comentário apontando o PR. O `Closes` não fecha sozinho porque a base é `develop`.

## Nunca

- Escrever no repositório, que é público, o nome, o logo, o telefone, o endereço, os perfis, as fotos ou as frases da escola real que serviu de inspiração.
- Criar modalidade ou horário fora do que está em `docs/conteudo.md`, ou inventar depoimento, número de alunos ou certificação.
- Colocar segredos no código ou em variáveis `NEXT_PUBLIC_*`, que ficam visíveis no navegador.
- Mesclar ou aprovar PR. Quem mescla é a usuária.
