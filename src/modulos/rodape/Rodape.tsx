import type { Ancora } from "@/compartilhado/ancora";
import type { Idioma } from "@/compartilhado/idioma";
import { Logo } from "@/compartilhado/Logo";
import { TrocaIdioma } from "@/compartilhado/TrocaIdioma";
import { Creditos } from "./Creditos";
import { MenuRodape } from "./MenuRodape";
import { textos } from "./textos";

type Props = {
  idioma: Idioma;
  ancoras: Ancora[];
  /** Id do conteúdo principal, destino do logo. */
  idDoConteudo: string;
};

/** Fim da página, com o aviso de projeto fictício e os créditos. */
export function Rodape({ idioma, ancoras, idDoConteudo }: Props) {
  const { nomeDoMenu, idioma: rotuloDoIdioma, avisoFicticio, fotos } = textos[idioma];

  return (
    <footer className="bg-fundo-escuro px-[max(5vw,1.4rem)] pt-[1.6rem] pb-8 text-center text-[0.95rem] text-texto-sobre-escuro">
      <div className="mx-auto max-w-[82rem] border-t border-current/30 pt-[1.6rem]">
        <a href={`#${idDoConteudo}`} className="mb-1 inline-flex min-h-[3.0625rem] items-center">
          <Logo />
        </a>
        <MenuRodape ancoras={ancoras} nome={nomeDoMenu} />
        <div
          role="group"
          aria-labelledby="rodape-idioma"
          className="mt-2 mb-4 flex flex-wrap items-center justify-center gap-x-4"
        >
          <span id="rodape-idioma">{rotuloDoIdioma}</span>
          <TrocaIdioma idioma={idioma} formato="nomes" />
        </div>
        <p className="mx-auto max-w-[60ch]">{avisoFicticio}</p>
        <Creditos rotulo={fotos} />
      </div>
    </footer>
  );
}
