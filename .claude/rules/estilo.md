---
paths:
  - "**/*.css"
  - "**/*.tsx"
---

# Estilo

- Tailwind CSS e um CSS global para as variáveis dos temas. Sem CSS-in-JS nem biblioteca de componentes, ícones ou animação.
- Cores só pelas variáveis com nome de função (`fundo`, `texto`, `destaque`), nunca por valor solto ou cor fixa do Tailwind.
- Letras e espaços em medidas relativas. O layout aguenta zoom de 200%.
- Classes repetidas viram componente.
- Layout pensado primeiro para celular.
- Confira cada seção nos temas claro, escuro e alto contraste. Contraste mínimo da WCAG 2.2 AA e foco visível.
- Nenhuma informação só pela cor. Respeite `prefers-reduced-motion` nas animações.
