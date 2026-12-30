import type { ReactNode } from "react";

type Props = {
  href: string;
  variante?: "cheio" | "contorno";
  /** Texto do botão e, se houver, um ícone. */
  children: ReactNode;
};

const aparencia = {
  cheio: "border-transparent bg-botao text-botao-texto hover:shadow-botao",
  contorno: "border-current hover:bg-current/10",
};

/** Link com aparência de botão. A altura mínima equivale a 52px. */
export function Botao({ href, variante = "cheio", children }: Props) {
  return (
    <a
      href={href}
      className={`inline-flex min-h-[3.6125rem] items-center justify-center gap-[0.6rem] rounded-[0.28rem] border-2 px-6 py-2 text-center font-semibold no-underline transition duration-200 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-reduce:transition-none ${aparencia[variante]}`}
    >
      {children}
    </a>
  );
}
