"use client";

import { type FocusEvent, useEffect, useRef, useState } from "react";
import type { Ancora } from "@/compartilhado/ancora";

type Props = { ancoras: Ancora[]; nome: string; textoDoBotao: string };

/** Links das seções. Em telas estreitas, ficam recolhidos atrás de um botão. */
export function Menu({ ancoras, nome, textoDoBotao }: Props) {
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!aberto) return;

    function fecharComEsc(evento: KeyboardEvent) {
      if (evento.key !== "Escape") return;
      setAberto(false);
      botao.current?.focus();
    }

    document.addEventListener("keydown", fecharComEsc);
    return () => document.removeEventListener("keydown", fecharComEsc);
  }, [aberto]);

  // Sem isto, o menu aberto cobriria o próximo item com foco
  function fecharAoSair(evento: FocusEvent<HTMLDivElement>) {
    const destino = evento.relatedTarget;
    if (destino && !evento.currentTarget.contains(destino)) setAberto(false);
  }

  return (
    <div onBlur={fecharAoSair}>
      {/* Sem JavaScript o botão não funcionaria, então some: resta o menu do rodapé */}
      <button
        ref={botao}
        type="button"
        aria-expanded={aberto}
        aria-controls="menu-principal"
        onClick={() => setAberto(!aberto)}
        className="min-h-[3.0625rem] cursor-pointer rounded-[0.28rem] border border-texto-secundario px-4 font-medium hover:border-texto aria-expanded:bg-botao aria-expanded:text-botao-texto md:hidden noscript:hidden"
      >
        {textoDoBotao}
      </button>
      <nav
        id="menu-principal"
        aria-label={nome}
        className={`absolute inset-x-0 top-full border-y border-linha bg-fundo px-[max(5vw,1.4rem)] py-1 md:static md:block md:border-0 md:p-0 ${aberto ? "" : "hidden"}`}
      >
        <ul className="flex flex-wrap justify-center gap-x-[clamp(0.6rem,3.5vw,1.6rem)]">
          {ancoras.map(({ id, nome }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setAberto(false)} className="link-de-menu">
                {nome}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
