import type { NextConfig } from "next";

const configuracao: NextConfig = {
  // Gera só arquivos estáticos, na pasta out/
  output: "export",
  // Impede o next dev de criar um AGENTS.md: as regras do projeto ficam no CLAUDE.md
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default configuracao;
