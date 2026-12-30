import type { ReactNode } from "react";

type Props = {
  /** Âncora da seção, usada também para ligar o título a ela. */
  id: string;
  titulo: string;
  fundo?: "normal" | "alternado";
  children: ReactNode;
};

const cores = {
  normal: "bg-fundo",
  alternado: "bg-fundo-alternado",
};

/** Faixa da página com título centralizado, largura máxima e espaços comuns. */
export function Secao({ id, titulo, fundo = "normal", children }: Props) {
  const idDoTitulo = `${id}-titulo`;

  return (
    <section
      id={id}
      aria-labelledby={idDoTitulo}
      className={`px-[max(5vw,1.4rem)] py-[clamp(2.4rem,4.6vw,4.2rem)] ${cores[fundo]}`}
    >
      <div className="mx-auto max-w-[82rem]">
        <h2
          id={idDoTitulo}
          className="text-center text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.12] font-semibold tracking-[-0.022em] text-balance"
        >
          {titulo}
        </h2>
        {children}
      </div>
    </section>
  );
}
