// Confere as regras de importação entre as pastas de src/ (docs/arquitetura.md).
// Uso: npm run importacoes, na raiz do projeto.
//
// Limite: só vê caminhos escritos por inteiro. Um import() com o caminho
// guardado em variável não é conferido.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const SRC = path.resolve("src");

// Troca comentários e o conteúdo dos textos por espaços, sem mudar as posições.
// Assim, um "import" citado num comentário ou num texto não conta.
function mascarar(codigo) {
  const trechos =
    /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`/g;
  const apagar = (texto) => texto.replace(/[^\n]/g, " ");
  return codigo.replace(trechos, (trecho) =>
    trecho[0] === "/" ? apagar(trecho) : `"${apagar(trecho.slice(1, -1))}"`,
  );
}

// Cobre: import/export ... from "x", import "x", import("x") e require("x").
function listarImportacoes(codigo) {
  const padrao = /(?<![\w$.])(?:from\s*|import\s*|(?:import|require)\s*\(\s*)"([^"]*)"/g;
  return [...mascarar(codigo).matchAll(padrao)].map((achado) => {
    const fim = achado.index + achado[0].length - 1;
    const inicio = fim - achado[1].length;
    return {
      caminho: codigo.slice(inicio, fim),
      linha: codigo.slice(0, inicio).split("\n").length,
    };
  });
}

// Devolve as partes do destino dentro de src/, ou null se for pacote ou arquivo de fora.
function localizarDestino(arquivo, caminho) {
  let destino;
  if (caminho.startsWith("@/")) destino = path.join(SRC, caminho.slice(2));
  else if (/^\.\.?(\/|$)/.test(caminho)) destino = path.resolve(path.dirname(arquivo), caminho);
  else return null;

  const partes = path.relative(SRC, destino).split(path.sep);
  return partes[0] === ".." ? null : partes;
}

// Devolve a regra quebrada, ou null se a importação for permitida.
function encontrarErro([pasta, modulo], [pastaDestino, moduloDestino, ...resto]) {
  if (pasta === "modulos") {
    if (pastaDestino === "app") return "modulos/ não pode importar app/";
    if (pastaDestino === "modulos" && moduloDestino !== modulo) {
      return "um módulo não pode importar outro módulo";
    }
  }
  if (pasta === "app" && pastaDestino === "modulos") {
    const pelaEntrada = moduloDestino && /^(index(\.[tj]s)?)?$/.test(resto.join("/"));
    if (!pelaEntrada) return "app/ só pode importar um módulo pelo index.ts dele";
  }
  if ((pasta === "compartilhado" || pasta === "dominio") && pastaDestino !== pasta) {
    return `${pasta}/ não pode importar outra pasta de src/`;
  }
  return null;
}

const arquivos = readdirSync(SRC, { recursive: true })
  .filter((nome) => /\.tsx?$/.test(nome))
  .sort();
let erros = 0;

for (const nome of arquivos) {
  const arquivo = path.join(SRC, nome);
  for (const { caminho, linha } of listarImportacoes(readFileSync(arquivo, "utf8"))) {
    const destino = localizarDestino(arquivo, caminho);
    const regra = destino && encontrarErro(nome.split(path.sep), destino);
    if (!regra) continue;
    erros++;
    console.error(`${path.join("src", nome)}:${linha}: ${regra} ("${caminho}")`);
  }
}

if (erros > 0) {
  console.error(`\nImportações proibidas: ${erros}. As regras estão em docs/arquitetura.md.`);
  process.exitCode = 1;
} else {
  console.log(`Importações corretas em ${arquivos.length} arquivos.`);
}
