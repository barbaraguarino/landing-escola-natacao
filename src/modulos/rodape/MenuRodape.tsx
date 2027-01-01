import type { Ancora } from "@/compartilhado/ancora";

type Props = { ancoras: Ancora[]; nome: string };

/** Links de todas as seções, sempre visíveis e sem depender de JavaScript. */
export function MenuRodape({ ancoras, nome }: Props) {
  return (
    <nav aria-label={nome}>
      <ul className="flex flex-wrap justify-center gap-x-[1.8rem]">
        {ancoras.map(({ id, nome }) => (
          <li key={id}>
            <a href={`#${id}`} className="link-de-menu">
              {nome}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
