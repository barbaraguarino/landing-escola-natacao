/** Desenho e nome da escola. O nome fica aqui porque é igual nos dois idiomas. */
export function Logo() {
  return (
    <span className="inline-flex items-center gap-[0.6rem] text-[1.3rem] font-bold tracking-[-0.02em]">
      <svg viewBox="0 0 48 48" aria-hidden="true" className="size-[2.1rem] flex-none">
        <path
          d="M38.5 11.5A18.5 18.5 0 1 0 38.5 36.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path d="M24 24 36 24" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <circle cx="24" cy="24" r="5.5" className="fill-detalhe-logo" />
      </svg>
      Compasso
    </span>
  );
}
