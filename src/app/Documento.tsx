import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next } from "next/font/google";
import type { ReactNode } from "react";
import type { Idioma } from "@/compartilhado/idioma";
import "./global.css";
import { textos } from "./textos";

// Baixada no build e servida pelo próprio site: o navegador não chama o Google.
// Sem adjustFontFallback, que poria uma Arial ajustada na frente da Verdana.
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ["latin"],
  variable: "--fonte-atkinson",
  fallback: ["Verdana", "sans-serif"],
  adjustFontFallback: false,
});

type Props = { idioma: Idioma; children: ReactNode };

/** Estrutura HTML comum às duas rotas, com o idioma declarado. */
export function Documento({ idioma, children }: Props) {
  return (
    <html lang={textos[idioma].codigoDoIdioma} className={atkinson.variable}>
      <body>{children}</body>
    </html>
  );
}

export function criarMetadados(idioma: Idioma): Metadata {
  const { tituloDaAba, descricao } = textos[idioma];
  return { title: tituloDaAba, description: descricao };
}
