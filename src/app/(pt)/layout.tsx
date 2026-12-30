import type { ReactNode } from "react";
import { criarMetadados, Documento } from "../Documento";

export const metadata = criarMetadados("pt");

export default function LayoutPortugues({ children }: { children: ReactNode }) {
  return <Documento idioma="pt">{children}</Documento>;
}
