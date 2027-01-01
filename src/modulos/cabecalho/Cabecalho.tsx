import type { Ancora } from "@/compartilhado/ancora";
import type { Idioma } from "@/compartilhado/idioma";
import { Logo } from "@/compartilhado/Logo";
import { TrocaIdioma } from "@/compartilhado/TrocaIdioma";
import { Menu } from "./Menu";
import { textos } from "./textos";

type Props = {
  idioma: Idioma;
  ancoras: Ancora[];
  /** Id do conteúdo principal, destino do logo e de "Pular para o conteúdo". */
  idDoConteudo: string;
};

/** Topo da página. Fica fixo, menos em telas muito baixas, onde tomaria espaço demais. */
export function Cabecalho({ idioma, ancoras, idDoConteudo }: Props) {
  const { pularParaConteudo, nomeDoMenu, botaoDoMenu } = textos[idioma];

  return (
    <>
      <a
        href={`#${idDoConteudo}`}
        className="fixed top-3 left-4 z-20 -translate-y-24 rounded-[0.28rem] bg-botao px-5 py-3 font-semibold text-botao-texto focus:translate-y-0"
      >
        {pularParaConteudo}
      </a>
      <header className="relative top-0 z-10 border-b border-linha bg-fundo px-[max(5vw,1.4rem)] py-[0.6rem] tela-alta:sticky">
        <div className="mx-auto flex max-w-[82rem] items-center gap-x-[1.4rem]">
          <a href={`#${idDoConteudo}`} className="mr-auto inline-flex min-h-[3.0625rem] items-center">
            <Logo />
          </a>
          <Menu ancoras={ancoras} nome={nomeDoMenu} textoDoBotao={botaoDoMenu} />
          <TrocaIdioma idioma={idioma} formato="sigla" />
        </div>
      </header>
    </>
  );
}
