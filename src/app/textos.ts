import type { Idioma } from "@/compartilhado/idioma";

type Textos = {
  codigoDoIdioma: string;
  tituloDaAba: string;
  descricao: string;
  titulo: string;
  aviso: string;
  outroIdioma: { nome: string; codigo: string; endereco: string };
};

export const textos: Record<Idioma, Textos> = {
  pt: {
    codigoDoIdioma: "pt-BR",
    tituloDaAba: "Compasso: natação, lutas e preparação física",
    descricao:
      "Da natação para bebês às aulas para idosos, com lutas, Krav Maga, funcional e preparatório para o TAF de concursos.",
    titulo: "Natação, lutas e preparação física em um só lugar",
    aviso:
      "Compasso é um projeto fictício, criado para portfólio. Nome, local, contatos e textos não são de uma escola real.",
    outroIdioma: { nome: "English", codigo: "en", endereco: "/en" },
  },
  en: {
    codigoDoIdioma: "en",
    tituloDaAba: "Compasso: swimming, martial arts and fitness training",
    descricao:
      "From baby swimming to classes for older adults, with martial arts, Krav Maga, functional training and preparation for public-service fitness tests.",
    titulo: "Swimming, martial arts and fitness training in one place",
    aviso:
      "Compasso is a fictional project, created for a portfolio. The name, location, contacts and text do not belong to a real school.",
    outroIdioma: { nome: "Português", codigo: "pt-BR", endereco: "/" },
  },
};
