# Landing page Maré Viva

Landing page de uma escola de natação fictícia, para portfólio. As regras gerais (idioma, "Aprovo", links e forma de trabalhar) ficam no `CLAUDE.md` global da usuária e não se repetem aqui.

## Onde está cada coisa

- `docs/STATUS.md`: estado atual e próximos passos. Leia no início e atualize ao terminar uma tarefa.
- `docs/decisions/README.md`: índice das decisões. Leia antes de propor algo grande e registre as novas seguindo `_modelo.md`.
- `docs/conteudo.md`: fonte dos textos, modalidades e horários.
- `.claude/rules/`: regras que só carregam ao mexer nos arquivos de cada área.

## Stack

- Next.js, React e TypeScript, com CSS Modules.
- Página estática, sem backend. Se algo exigir servidor, avise antes.

## Comandos

O projeto Next.js ainda não foi criado. Registre aqui os comandos reais quando existirem e não invente outros.

## Dependências

- Só o essencial: Next.js, React, TypeScript e os tipos. Para propor outra, explique por que o CSS, o navegador ou o Next.js não resolvem.
- Versões exatas, com o `package-lock.json` no repositório. Para instalar o que já está definido, use `npm ci`.
- O `.npmrc` bloqueia scripts de instalação dos pacotes. Não desative isso sem o sim da usuária.
- Antes de adicionar ou atualizar um pacote, confira o nome, a origem, a licença e se há alerta de segurança.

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
- Inventar modalidade, horário, depoimento, número de alunos ou certificação.
- Colocar segredos no código ou em variáveis `NEXT_PUBLIC_*`, que ficam visíveis no navegador.
- Mesclar ou aprovar PR. Quem mescla é a usuária.
