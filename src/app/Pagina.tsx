import type { Idioma } from "@/compartilhado/idioma";
import { textos } from "./textos";

type Props = { idioma: Idioma };

/** Monta a página. Por enquanto, só a base: os módulos entram nos próximos itens do backlog. */
export function Pagina({ idioma }: Props) {
  const { titulo, aviso, outroIdioma } = textos[idioma];

  return (
    <main className="mx-auto grid min-h-svh max-w-2xl content-center justify-items-center gap-6 p-6 text-center">
      <h1 className="text-4xl font-semibold text-balance">{titulo}</h1>
      <p>{aviso}</p>
      <a
        className="inline-flex min-h-11 items-center underline underline-offset-4"
        href={outroIdioma.endereco}
        hrefLang={outroIdioma.codigo}
        lang={outroIdioma.codigo}
      >
        {outroIdioma.nome}
      </a>
    </main>
  );
}
