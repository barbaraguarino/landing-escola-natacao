import type { Idioma } from "@/compartilhado/idioma";

type Textos = {
  codigoDoIdioma: string;
  tituloDaAba: string;
  descricao: string;
  titulo: string;
  aviso: string;
  outroIdioma: { nome: string; codigo: string; endereco: string };
  verHorarios: string;
  // Amostras da página provisória: cada seção real terá os próprios textos no módulo dela
  horarios: { titulo: string; turma: string; idade: string; quando: string };
  local: { titulo: string; bairro: string; aviso: string; verNoMapa: string };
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
    verHorarios: "Ver horários",
    horarios: {
      titulo: "Turmas e horários",
      turma: "Hidroterapia",
      idade: "Adultos e idosos",
      quando: "Seg. e qua., 14h",
    },
    local: {
      titulo: "Onde fica",
      bairro: "Lagoa, Rio de Janeiro",
      aviso: "Local ilustrativo",
      verNoMapa: "Ver no mapa",
    },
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
    verHorarios: "See schedule",
    horarios: {
      titulo: "Classes and schedule",
      turma: "Aquatic therapy",
      idade: "Adults and older adults",
      quando: "Mon, Wed, 2:00 pm",
    },
    local: {
      titulo: "Location",
      bairro: "Lagoa, Rio de Janeiro",
      aviso: "Illustrative location",
      verNoMapa: "View on the map",
    },
  },
};
