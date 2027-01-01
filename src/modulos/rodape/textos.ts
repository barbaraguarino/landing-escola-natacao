import type { Idioma } from "@/compartilhado/idioma";

type Textos = {
  nomeDoMenu: string;
  idioma: string;
  avisoFicticio: string;
  fotos: string;
};

export const textos: Record<Idioma, Textos> = {
  pt: {
    nomeDoMenu: "Menu do rodapé",
    idioma: "Idioma",
    avisoFicticio:
      "Compasso é um projeto fictício, criado para portfólio. Nome, local, contatos e textos não são de uma escola real.",
    fotos: "Fotos:",
  },
  en: {
    nomeDoMenu: "Footer menu",
    idioma: "Language",
    avisoFicticio:
      "Compasso is a fictional project, created for a portfolio. The name, location, contacts and text do not belong to a real school.",
    fotos: "Photos:",
  },
};
