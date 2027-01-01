# Backlog

Passo a passo do projeto, em ordem. A issue é criada só quando o item vai começar.

**Situação:** a fazer · em andamento · feito

## 1. Base

| Nº | Item | Pronto quando | Situação | Issue |
|---|---|---|---|---|
| 1 | Criar a base do projeto Next.js | Build passa com Tailwind, e `/` e `/en` abrem com o idioma certo declarado | feito | [#1](https://github.com/barbaraguarino/landing-escola-natacao/issues/1) |
| 2 | Desenhar a identidade visual e o layout | Design aprovado em celular e computador, com nome, logo próprio, fontes e temas claro, escuro e alto contraste com contraste conferido | feito | |
| 3 | Verificação automática nos PRs | Cada PR confere tipos, build e as regras de importação entre pastas, com um script próprio e sem pacote novo | feito | [#3](https://github.com/barbaraguarino/landing-escola-natacao/issues/3) |
| 4 | Cores, fonte e componentes comuns | Variáveis dos três temas, fonte servida pelo próprio site e `Botao`, `Secao` e `Logo` prontos | feito | [#5](https://github.com/barbaraguarino/landing-escola-natacao/issues/5) |
| 5 | Criar cabeçalho e rodapé | O menu e a troca de idioma funcionam no celular, há o link "Pular para o conteúdo" e o rodapé mostra menu, aviso de projeto fictício e créditos das fotos | feito | [#7](https://github.com/barbaraguarino/landing-escola-natacao/issues/7) |
| 6 | Preferências de leitura | Tema, contraste e pausa das animações mudam a página, continuam após recarregar, ignoram valor salvo inválido e funcionam pelo teclado | a fazer | |

## 2. Seções

Além do que está na tabela, toda seção só fica pronta em português e inglês, conferida nos três temas, com zoom de 200%, pelo teclado e de acordo com `arquitetura.md`.

| Nº | Item | Pronto quando | Situação | Issue |
|---|---|---|---|---|
| 7 | Abertura | Tela inteira com água em movimento, título, botão "Ver horários" e seta que desce até as modalidades | a fazer | |
| 8 | Fotos | As fotos de `conteudo.md` no projeto, em tamanho adequado e com texto alternativo nos dois idiomas | a fazer | |
| 9 | Modalidades | Seis blocos com foto, e clicar em um deles leva aos horários | a fazer | |
| 10 | Horários | Todas as turmas da piscina e da sala de treino, com filtro por público e pela modalidade clicada nas fotos | a fazer | |
| 11 | Onde fica | Foto, mapa que acompanha os temas, aviso "Local ilustrativo" e crédito do OpenStreetMap | a fazer | |
| 12 | Dúvidas frequentes | As perguntas abrem e fecham também pelo teclado | a fazer | |
| 13 | Contato | Botão do WhatsApp e e-mail fictícios, sem backend e sem chegar a uma pessoa real; a mensagem cita o filtro escolhido | a fazer | |

## 3. Acabamento e publicação

| Nº | Item | Pronto quando | Situação | Issue |
|---|---|---|---|---|
| 14 | Revisar acessibilidade e desempenho | Página conferida com leitor de tela, zoom de 200%, teclado, celular e Lighthouse | a fazer | |
| 15 | Busca, compartilhamento e página 404 | Título, descrição, ícone, prévia do link, ligação entre os dois idiomas e página de endereço não encontrado | a fazer | |
| 16 | Escrever os testes | Testes de unidade e de integração cobrem regras, preferências e as duas páginas, e rodam com um comando e nos PRs | a fazer | |
| 17 | Publicar a versão 1.0 | Página no ar em hospedagem gratuita, com `npm audit` conferido, cabeçalhos de segurança, tag da versão e link no README | a fazer | |

## Depois

| Nº | Item | Pronto quando | Situação | Issue |
|---|---|---|---|---|
| 18 | Inclusão | Texto definido pela autora em `conteudo.md` e publicado na página | a fazer | |

## Como usar

1. Escolha o próximo item "a fazer".
2. Crie a issue e a branch `feature/...` a partir da `develop`. Marque "em andamento" e ligue a issue aqui.
3. Desenvolva seguindo `arquitetura.md`, confira o "pronto quando" e marque "feito" no mesmo PR.
4. Ideia nova entra aqui antes de virar issue.
