import type { Idioma } from "./idioma";

type Props = {
  idioma: Idioma;
  /** "sigla" mostra só o outro idioma; "nomes" mostra os dois e marca o atual. */
  formato: "sigla" | "nomes";
};

// Ficam aqui porque cada idioma aparece escrito nele mesmo, nas duas versões da página
const opcoes = [
  { idioma: "pt", codigo: "pt-BR", sigla: "PT", nome: "Português", endereco: "/" },
  { idioma: "en", codigo: "en", sigla: "EN", nome: "English", endereco: "/en" },
] as const;

/** Links entre as versões da página. São links porque cada idioma tem o seu endereço. */
export function TrocaIdioma({ idioma, formato }: Props) {
  const visiveis =
    formato === "nomes" ? opcoes : opcoes.filter((opcao) => opcao.idioma !== idioma);

  return visiveis.map((opcao) => (
    <a
      key={opcao.idioma}
      href={opcao.endereco}
      hrefLang={opcao.codigo}
      lang={opcao.codigo}
      aria-label={formato === "sigla" ? `${opcao.sigla}, ${opcao.nome}` : undefined}
      aria-current={opcao.idioma === idioma ? "page" : undefined}
      className={`link-de-menu ${formato === "sigla" ? "font-semibold" : ""}`}
    >
      {formato === "sigla" ? opcao.sigla : opcao.nome}
    </a>
  ));
}
