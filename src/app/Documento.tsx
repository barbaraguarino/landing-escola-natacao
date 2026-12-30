import type { Metadata } from "next";
import type { ReactNode } from "react";
import type { Idioma } from "@/compartilhado/idioma";
import "./global.css";
import { textos } from "./textos";

type Props = { idioma: Idioma; children: ReactNode };

/** Estrutura HTML comum às duas rotas, com o idioma declarado. */
export function Documento({ idioma, children }: Props) {
  return (
    <html lang={textos[idioma].codigoDoIdioma}>
      <body>{children}</body>
    </html>
  );
}

export function criarMetadados(idioma: Idioma): Metadata {
  const { tituloDaAba, descricao } = textos[idioma];
  return { title: tituloDaAba, description: descricao };
}
