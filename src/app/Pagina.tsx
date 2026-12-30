import { Botao } from "@/compartilhado/Botao";
import type { Idioma } from "@/compartilhado/idioma";
import { Logo } from "@/compartilhado/Logo";
import { Secao } from "@/compartilhado/Secao";
import { textos } from "./textos";

type Props = { idioma: Idioma };

/** Monta a página. Provisória: mostra a base visual até os módulos entrarem. */
export function Pagina({ idioma }: Props) {
  const { titulo, aviso, outroIdioma, verHorarios, horarios, local } = textos[idioma];

  return (
    <main>
      <div className="mx-auto grid max-w-[46rem] justify-items-center gap-6 px-6 py-20 text-center">
        <Logo />
        <h1 className="text-4xl font-semibold text-balance">{titulo}</h1>
        <p className="text-texto-secundario">{aviso}</p>
        <Botao href="#horarios">{verHorarios}</Botao>
        <a
          className="inline-flex min-h-12 items-center underline underline-offset-4"
          href={outroIdioma.endereco}
          hrefLang={outroIdioma.codigo}
          lang={outroIdioma.codigo}
        >
          {outroIdioma.nome}
        </a>
      </div>

      <Secao id="horarios" titulo={horarios.titulo} fundo="alternado">
        <div className="mt-6 text-center">
          <p className="font-semibold">{horarios.turma}</p>
          <p className="text-texto-secundario">{horarios.idade}</p>
          <p>{horarios.quando}</p>
        </div>
      </Secao>

      <Secao id="onde" titulo={local.titulo}>
        <div className="mt-6 grid justify-items-center gap-6 text-center">
          <div>
            <p className="font-semibold">{local.bairro}</p>
            <p className="text-texto-secundario">{local.aviso}</p>
          </div>
          <Botao
            href="https://www.openstreetmap.org/#map=15/-22.9702/-43.2113"
            variante="contorno"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 flex-none">
              <path
                d="M12 21C8 16 6 13 6 9.5a6 6 0 0 1 12 0C18 13 16 16 12 21Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="9.5" r="1.8" fill="currentColor" />
            </svg>
            {local.verNoMapa}
          </Botao>
        </div>
      </Secao>
    </main>
  );
}
