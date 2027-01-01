# Arquitetura

Módulos fechados, um por parte da página, com camadas simples dentro de cada um. Estrutura planejada: este arquivo é atualizado conforme o código é criado.

## Pastas

```
src/
├── app/                      rotas (/ e /en), montagem da página, filtro escolhido e variáveis dos temas
├── modulos/                  um módulo por parte da página
│   ├── horarios/             exemplo de módulo completo
│   │   ├── index.ts          entrada: o único arquivo visível de fora
│   │   ├── Horarios.tsx      tela
│   │   ├── regras.ts         funções puras
│   │   ├── dados.ts          dados e tipos
│   │   └── textos.ts         português e inglês
│   └── ...
├── compartilhado/            peças visuais genéricas e os tipos Idioma e Ancora
└── dominio/                  só os tipos comuns da escola: Publico e Modalidade
```

## Entre as pastas

| Pasta | Faz | Pode importar |
|---|---|---|
| `app/` | Define o idioma, a ordem dos módulos e o que passa de um para outro | `modulos/` (só pelo `index.ts`), `compartilhado/` e `dominio/` |
| `modulos/` | Cada um cuida de uma parte da página, do dado à tela | `compartilhado/` e `dominio/` |
| `compartilhado/` | Peças genéricas, sem saber nada da escola | Nenhuma |
| `dominio/` | Tipos usados por mais de um módulo, sem telas nem dados | Nenhuma |

O comando `npm run importacoes` confere essas regras e roda em cada PR.

Um módulo nunca importa outro. Quando dois precisam se encontrar, quem junta é o `app/`:

- o rodapé recebe os controles de leitura já prontos;
- os menus recebem a lista de âncoras que cada módulo informa no `index.ts`;
- o filtro escolhido fica num componente do `app/`, que o passa para modalidades, horários e contato.

## Módulos

| Módulo | Componentes internos | Regras | Roda no navegador |
|---|---|---|---|
| `cabecalho` | Menu | Nenhuma | Abrir e fechar o menu |
| `abertura` | Agua, Seta | Nenhuma | Animação da água |
| `modalidades` | CartaoModalidade | Nenhuma | Clique que escolhe a modalidade |
| `horarios` | Filtro, TabelaTurmas | Filtrar, contar e formatar a hora por idioma | Filtro |
| `local` | Mapa | Nenhuma | Nada |
| `duvidas` | Pergunta, com `<details>` | Nenhuma | Nada |
| `contato` | BotaoWhatsApp | Montar a mensagem e o link | Mensagem conforme o filtro |
| `preferencias` | Tema, Contraste, Pausa | Validar o que foi salvo | Tudo |
| `rodape` | MenuRodape, Creditos | Nenhuma | Nada |

Em `compartilhado/` ficam `Botao`, `Secao`, `Logo`, `TrocaIdioma` (usado no cabeçalho e no rodapé) e `Surgir` (entrada ao rolar), além dos tipos `Idioma` e `Ancora` (id e nome de cada link dos menus).

## Dentro de um módulo

| Camada | Arquivo | Faz | Pode usar |
|---|---|---|---|
| Tela | `*.tsx` | Mostra o conteúdo e reage a cliques | Regras, dados e textos |
| Regras | `regras.ts` | Calcula e valida, sem React | Só os tipos de `dados.ts` e de `dominio/` |
| Conteúdo | `dados.ts` e `textos.ts` | Guarda dados e textos | Só os tipos de `dominio/` e `Idioma` |

Só o módulo `preferencias/` tem mais um arquivo, `armazenamento.ts`, que isola o acesso ao navegador.

**Crie só os arquivos necessários.** O rodapé, por exemplo, não tem regras, então não tem `regras.ts`.

## Caminho dos dados

1. A rota define o idioma e o `app/` o passa para cada módulo, como em `<Duvidas idioma="pt" />`.
2. O módulo escolhe os próprios textos e dados e monta a tela.
3. O build gera o HTML pronto. No navegador roda só o que a tabela de módulos indica, e o conteúdo continua visível sem JavaScript.

## Princípios (SOLID)

Os princípios foram reunidos por Robert C. Martin para a orientação a objetos. Aqui estão adaptados a componentes e funções e servem de critério na revisão de cada PR.

| Princípio | Neste projeto |
|---|---|
| **S**, responsabilidade única | Cada peça tem um motivo para mudar: `TabelaTurmas` mostra, `regras.ts` filtra |
| **O**, aberto para extensão, fechado para mudança | Uma turma nova entra em `dados.ts`, sem alterar a tela |
| **L**, substituição de Liskov | Os textos dos dois idiomas têm o mesmo tipo, então um substitui o outro sem quebrar a tela |
| **I**, segregação de interfaces | O componente recebe só o que usa: o contato recebe o filtro, não a lista de turmas |
| **D**, inversão de dependência | As preferências dependem de "ler" e "salvar", não do `localStorage`; no teste entra um substituto |

Não crie interface, camada ou abstração só para cumprir um princípio.

## Segurança

- Nenhum segredo no código e nenhum script de terceiros.
- Nenhum HTML montado a partir de texto (`dangerouslySetInnerHTML`).
- O que vem do `localStorage` é validado antes do uso; se for inválido, vale o padrão.
- Texto que entra em um link, como a mensagem do WhatsApp, é codificado.
- Poucas dependências, com versões exatas, e `npm audit` antes de publicar.
- Os cabeçalhos de segurança, como a CSP (limita o que a página pode carregar), dependem da hospedagem e entram no item de publicação.

## Regras de escrita

- Uma peça vai para `compartilhado/` quando o segundo módulo precisar dela, não antes.
- Nenhum texto visível fica escrito na tela: todo texto está em `textos.ts`, com o mesmo tipo nos dois idiomas.
- Cores só pelas variáveis com nome de função (`fundo`, `texto`, `destaque`) e letras em medidas relativas.
- Nomes em português, exceto os exigidos pelas ferramentas.

## Do design ao código

O layout é desenhado e aprovado antes de virar código. Cores, fontes e espaços aprovados viram variáveis no CSS global, e cada bloco do desenho vira um módulo. O código do design serve de referência e não é copiado para o projeto.

## Código testável

Os testes são escritos depois, no item próprio do backlog. Até lá:

- toda conta ou validação fica em `regras.ts` e recebe por parâmetro o que precisa;
- o acesso ao `localStorage` fica só em `armazenamento.ts`;
- nenhum arquivo executa ações só por ser importado.

A ferramenta prevista é o `node:test`, que já vem no Node.js. O Playwright será avaliado para testes no navegador.
