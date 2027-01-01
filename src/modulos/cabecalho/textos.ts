import type { Idioma } from "@/compartilhado/idioma";

type Textos = {
  pularParaConteudo: string;
  nomeDoMenu: string;
  botaoDoMenu: string;
};

export const textos: Record<Idioma, Textos> = {
  pt: {
    pularParaConteudo: "Pular para o conteúdo",
    nomeDoMenu: "Menu principal",
    botaoDoMenu: "Menu",
  },
  en: {
    pularParaConteudo: "Skip to content",
    nomeDoMenu: "Main menu",
    botaoDoMenu: "Menu",
  },
};
