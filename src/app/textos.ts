import type { Idioma } from "@/compartilhado/idioma";

/** Id de cada seção, usado como âncora nos menus. */
export type IdDaSecao = "modalidades" | "horarios" | "onde" | "duvidas" | "contato";

type Textos = {
  codigoDoIdioma: string;
  tituloDaAba: string;
  descricao: string;
  // Provisórios: cada seção real terá os próprios textos no módulo dela
  titulo: string;
  verHorarios: string;
  secoes: Record<IdDaSecao, { titulo: string; nomeNoMenu: string }>;
};

export const textos: Record<Idioma, Textos> = {
  pt: {
    codigoDoIdioma: "pt-BR",
    tituloDaAba: "Compasso: natação, lutas e preparação física",
    descricao:
      "Da natação para bebês às aulas para idosos, com lutas, Krav Maga, funcional e preparatório para o TAF de concursos.",
    titulo: "Natação, lutas e preparação física em um só lugar",
    verHorarios: "Ver horários",
    secoes: {
      modalidades: { titulo: "Modalidades", nomeNoMenu: "Aulas" },
      horarios: { titulo: "Turmas e horários", nomeNoMenu: "Horários" },
      onde: { titulo: "Onde fica", nomeNoMenu: "Onde fica" },
      duvidas: { titulo: "Dúvidas frequentes", nomeNoMenu: "Dúvidas" },
      contato: { titulo: "Agende uma aula experimental", nomeNoMenu: "Contato" },
    },
  },
  en: {
    codigoDoIdioma: "en",
    tituloDaAba: "Compasso: swimming, martial arts and fitness training",
    descricao:
      "From baby swimming to classes for older adults, with martial arts, Krav Maga, functional training and preparation for public-service fitness tests.",
    titulo: "Swimming, martial arts and fitness training in one place",
    verHorarios: "See schedule",
    secoes: {
      modalidades: { titulo: "Classes", nomeNoMenu: "Classes" },
      horarios: { titulo: "Classes and schedule", nomeNoMenu: "Schedule" },
      onde: { titulo: "Location", nomeNoMenu: "Location" },
      duvidas: { titulo: "Frequently asked questions", nomeNoMenu: "Questions" },
      contato: { titulo: "Book a trial class", nomeNoMenu: "Contact" },
    },
  },
};
