# Decisões

Só entram escolhas que mudam o projeto e tinham alternativa real. Cada uma ocupa poucas linhas. Se uma decisão mudar, atualize o texto dela e diga o que valia antes; o histórico completo fica no Git.

## Next.js com React e TypeScript (2026-12-28)

- **Por quê:** componentes separam bem as seções, o HTML sai pronto do build e o TypeScript aponta erros nos dados. React é bastante pedido em vagas de frontend.
- **Alternativas:** React com Vite (mais simples, mas não pratica Next.js), Angular (mais estrutura do que uma página precisa) e HTML puro (não pratica um framework).
- **Atenção:** a página é estática, então recursos que precisam de servidor ficam de fora.

## Escola fictícia (2026-12-28)

- **Por quê:** o conteúdo se inspira nos serviços de uma escola real, mas o projeto é um portfólio público e não a representa. Nome, logo, contatos, pessoas e textos são fictícios, e a página avisa isso.
- **Alternativa:** usar a identidade real, o que exigiria autorização.
- **Atenção:** "Maré Viva" é provisório. Antes de publicar, verificar se já existe uma escola com esse nome.

## Tailwind CSS e poucas dependências (2026-12-28)

- **Por quê:** o Tailwind é pedido em vagas e trabalha só no build. Fora ele, só o essencial, com versões exatas e scripts de instalação bloqueados, para reduzir a manutenção e a exposição a ataques no npm.
- **Alternativas:** CSS Modules (escolha anterior, com menos pacotes) e biblioteca de componentes (esconde o que o projeto quer demonstrar).
- **Atenção:** os pacotes obrigatórios passam de 21 para 39, sem falhas conhecidas no `npm audit` nesta data.

## Arquitetura por seções e testes com `node:test` (2026-12-28)

- **Por quê:** cada seção muda sem afetar as outras, e dados sem React são simples de testar. O `node:test` já vem no Node.js. Detalhes em [`arquitetura.md`](arquitetura.md).
- **Alternativas:** Vitest com Testing Library e Playwright (mais recursos e mais dependências) e arquitetura em camadas completa (sem utilidade numa página sem regras de negócio).
- **Atenção:** o comportamento no navegador é conferido à mão no início. Falta confirmar que o `node:test` roda bem com o TypeScript do projeto.

## Português e inglês em endereços separados (2026-12-28)

- **Por quê:** `/` e `/en` permitem compartilhar o link em cada idioma e informam o idioma certo a buscadores e leitores de tela. O TypeScript acusa tradução faltando.
- **Alternativas:** trocar o idioma no mesmo endereço e usar uma biblioteca de tradução (útil com muitos idiomas).
- **Atenção:** todo texto novo precisa das duas versões.

## Temas e acessibilidade em uma única página (2026-12-28)

- **Por quê:** uma versão separada tende a ficar desatualizada e isola quem precisa dela. A página oferece tema claro, escuro ou automático, tamanho da letra e alto contraste, com as escolhas guardadas só no navegador.
- **Alternativas:** página separada e ferramenta pronta que se sobrepõe ao site.
- **Atenção:** a meta é a WCAG 2.2 AA, e só pode ser declarada depois da revisão prevista no backlog.
