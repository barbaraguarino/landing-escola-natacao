# ADR-0001: Next.js com TypeScript

- Data: 2026-12-28
- Status: aceita

## Contexto

O projeto é um portfólio e deve praticar uma tecnologia pedida em vagas de frontend no Rio de Janeiro.

## Decisão

Usar Next.js com React e TypeScript, gerando uma página estática.

## Justificativa

Numa consulta informal a sites de vagas, React apareceu mais que Angular no Rio, inclusive em estágios. O Next.js é feito sobre React, então o projeto pratica os dois. Os números variam por site e não são uma estatística.

## Alternativas consideradas

- React com Vite: mais simples e suficiente para uma página, mas não pratica Next.js
- Angular: pedido em vagas full stack com .NET ou Java, com menos sinais de vagas de entrada
- HTML, CSS e JavaScript puros: sem dependências, mas não praticam um framework pedido em vagas

## Consequências

O projeto passa a depender do Node.js e do npm. A exportação estática não aceita recursos que precisam de servidor.
