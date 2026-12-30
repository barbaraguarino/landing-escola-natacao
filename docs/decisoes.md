# Decisões

Só entram escolhas que mudam o projeto e tinham alternativa real. Cada uma ocupa poucas linhas. Se uma decisão mudar, atualize o texto dela e diga o que valia antes; o histórico completo fica no Git.

## Next.js com React e TypeScript (2026-12-28)

- **Por quê:** componentes separam bem as seções, o HTML sai pronto do build e o TypeScript aponta erros nos dados. React é bastante pedido em vagas de frontend.
- **Alternativas:** React com Vite (mais simples, mas não pratica Next.js), Angular (mais estrutura do que uma página precisa) e HTML puro (não pratica um framework).
- **Atenção:** a página é estática, então recursos que precisam de servidor ficam de fora.

## Escola fictícia (2026-12-28)

- **Por quê:** o conteúdo se inspira nos serviços de uma escola real, mas o projeto é um portfólio público e não a representa. Nome, logo, contatos, local e textos são fictícios, e a página avisa isso.
- **Alternativa:** usar a identidade real, o que exigiria autorização.
- **Atenção:** o nome é "Compasso" (antes, "Maré Viva", que lembrava só piscina). Uma busca simples não achou escola do ramo com esse nome no Rio de Janeiro; conferir de novo antes de publicar.

## Tailwind CSS e poucas dependências (2026-12-28)

- **Por quê:** o Tailwind é pedido em vagas e trabalha só no build. Fora ele, só o essencial, com versões exatas e scripts de instalação bloqueados, para reduzir a manutenção e a exposição a ataques no npm.
- **Alternativas:** CSS Modules (escolha anterior, com menos pacotes) e biblioteca de componentes (esconde o que o projeto quer demonstrar).
- **Atenção:** os pacotes obrigatórios passam de 21 para 39, sem falhas conhecidas no `npm audit` nesta data.

## Arquitetura em módulos, com testes no fim (2026-12-28)

- **Por quê:** cada parte da página fica em um módulo fechado, com tela, regras e conteúdo separados. Mudar um módulo não afeta os outros, e regras sem React são simples de testar. Os princípios SOLID, adaptados a componentes, guiam a revisão. O código nasce testável, mas os testes são escritos depois das seções, com o `node:test`, que já vem no Node.js. Detalhes em [`arquitetura.md`](arquitetura.md).
- **Alternativas:** pastas por tipo de arquivo (primeira proposta, que espalhava cada seção por várias pastas), escrever os testes junto com cada seção (encontra erros mais cedo), Vitest com Testing Library e Playwright (mais recursos e mais dependências) e arquitetura em camadas completa (sem utilidade numa página sem regras de negócio).
- **Atenção:** até lá, cada item é conferido à mão. Falta confirmar que o `node:test` roda bem com o TypeScript do projeto. O ESLint ficou de fora porque traz vários pacotes; tipos, build e um script próprio cobrem o essencial.

## Português e inglês em endereços separados (2026-12-28)

- **Por quê:** `/` e `/en` permitem compartilhar o link em cada idioma e informam o idioma certo a buscadores e leitores de tela. O TypeScript acusa tradução faltando.
- **Alternativas:** trocar o idioma no mesmo endereço e usar uma biblioteca de tradução (útil com muitos idiomas).
- **Atenção:** todo texto novo precisa das duas versões.

## Temas e acessibilidade em uma única página (2026-12-28)

- **Por quê:** uma versão separada tende a ficar desatualizada e isola quem precisa dela. A página oferece tema claro, escuro ou automático, alto contraste e pausa das animações, com as escolhas guardadas só no navegador.
- **Alternativas:** botões de tamanho da letra (escolha anterior; o zoom do navegador já resolve, e o layout se adapta a ele), página separada e ferramenta pronta que se sobrepõe ao site.
- **Atenção:** a meta é a WCAG 2.2 AA, e só pode ser declarada depois da revisão prevista no backlog.

## Design aprovado antes do código (2026-12-28)

- **Por quê:** mudar um desenho é mais rápido do que mudar seções prontas, e os temas e idiomas são vistos juntos desde o início.
- **Alternativa:** definir o visual direto no código, seção por seção.
- **Atenção:** o desenho é feito num artefato do Claude, que é privado. O link não entra no repositório; o que for aprovado é registrado em `conteudo.md`.

## Fotos de banco gratuito e mapa próprio (2026-12-28)

- **Por quê:** fotos reais passam mais seriedade do que ilustrações. O mapa desenhado acompanha os temas, não carrega nada de terceiros e não exige chave nem conta.
- **Alternativas:** ilustrações animadas (primeira versão, que parecia infantil) e mapa incorporado do Google (interativo, mas com código e rastreamento de terceiros).
- **Atenção:** o local é a Lagoa Rodrigo de Freitas, só como ilustração. O crédito do OpenStreetMap é obrigatório. Autoria e origem das fotos ficam em `conteudo.md`.
