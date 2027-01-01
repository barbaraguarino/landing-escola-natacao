import { Botao } from "@/compartilhado/Botao";
import type { Idioma } from "@/compartilhado/idioma";
import { Secao } from "@/compartilhado/Secao";
import { Cabecalho } from "@/modulos/cabecalho";
import { Rodape } from "@/modulos/rodape";
import { type IdDaSecao, textos } from "./textos";

type Props = { idioma: Idioma };

const idDoConteudo = "conteudo";

const secoesDaPagina: { id: IdDaSecao; fundo: "normal" | "alternado" }[] = [
  { id: "modalidades", fundo: "normal" },
  { id: "horarios", fundo: "alternado" },
  { id: "onde", fundo: "normal" },
  { id: "duvidas", fundo: "alternado" },
  { id: "contato", fundo: "normal" },
];

/** Monta a página. As seções são provisórias, só com o título, até os módulos entrarem. */
export function Pagina({ idioma }: Props) {
  const { titulo, verHorarios, secoes } = textos[idioma];

  const ancorasDoRodape = secoesDaPagina.map(({ id }) => ({ id, nome: secoes[id].nomeNoMenu }));
  // "Onde fica" aparece só no menu do rodapé
  const ancorasDoCabecalho = ancorasDoRodape.filter(({ id }) => id !== "onde");

  return (
    <>
      <Cabecalho idioma={idioma} ancoras={ancorasDoCabecalho} idDoConteudo={idDoConteudo} />
      {/* tabIndex permite receber o foco de "Pular para o conteúdo" */}
      <main id={idDoConteudo} tabIndex={-1} className="outline-none">
        <div className="mx-auto grid max-w-[46rem] justify-items-center gap-6 px-6 py-20 text-center">
          <h1 className="text-4xl font-semibold text-balance">{titulo}</h1>
          <Botao href="#horarios">{verHorarios}</Botao>
        </div>
        {secoesDaPagina.map(({ id, fundo }) => (
          <Secao key={id} id={id} titulo={secoes[id].titulo} fundo={fundo}>
            {null}
          </Secao>
        ))}
      </main>
      <Rodape idioma={idioma} ancoras={ancorasDoRodape} idDoConteudo={idDoConteudo} />
    </>
  );
}
