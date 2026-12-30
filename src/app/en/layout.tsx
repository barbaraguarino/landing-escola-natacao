import type { ReactNode } from "react";
import { criarMetadados, Documento } from "../Documento";

export const metadata = criarMetadados("en");

export default function LayoutIngles({ children }: { children: ReactNode }) {
  return <Documento idioma="en">{children}</Documento>;
}
