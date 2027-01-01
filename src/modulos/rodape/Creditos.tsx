import { Fragment } from "react";
import { creditos } from "./dados";

type Props = { rotulo: string };

/** Autoria das fotos, com link para a origem de cada uma. */
export function Creditos({ rotulo }: Props) {
  return (
    <p className="mt-2 leading-[1.9]">
      {rotulo}{" "}
      {creditos.map(({ autoria, origem }, posicao) => (
        <Fragment key={origem}>
          {posicao > 0 && ", "}
          <a href={origem} className="underline underline-offset-4 hover:decoration-2">
            {autoria}
          </a>
        </Fragment>
      ))}{" "}
      (Unsplash)
    </p>
  );
}
