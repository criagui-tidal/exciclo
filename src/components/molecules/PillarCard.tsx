import Image from "next/image";
import Link from "next/link";

import CheckIcon from "@/components/atoms/CheckIcon";
import Eyebrow from "@/components/atoms/Eyebrow";

// Las tres líneas de servicio. La home las muestra sin `signals`; la página
// "Servicios" las amplía con las señales de que el problema existe, que es lo
// que hace que el lector se reconozca. `subtitle` es la bajada en el idioma de
// la página, porque el nombre del servicio se mantiene en inglés.

export type Pillar = {
  index: string;
  color: string;
  title: string;
  subtitle?: string;
  body: string;
  outcome: string;
  signals?: string[];
  // Foto de cabecera opcional: la home la usa, la página de servicios no.
  image?: string;
  imageAlt?: string;
};

export default function PillarCard({
  pillar,
  outcomeLabel,
  signalsLabel,
  href,
  linkLabel,
}: {
  pillar: Pillar;
  outcomeLabel: string;
  signalsLabel?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-surface">
      {pillar.image ? (
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={pillar.image}
            alt={pillar.imageAlt ?? ""}
            fill
            sizes="(max-width: 1024px) 100vw, 400px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-1.5"
            style={{ backgroundColor: pillar.color }}
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-5 p-7 lg:p-8">
        <div
          className="font-display text-[40px] font-bold leading-none"
          style={{ color: pillar.color }}
        >
          {pillar.index}
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="m-0 font-display text-[26px] font-bold leading-[1.12] text-balance">
            {pillar.title}
          </h3>
          {pillar.subtitle ? (
            <p className="m-0 text-[15px] font-semibold leading-snug text-muted">
              {pillar.subtitle}
            </p>
          ) : null}
        </div>
        <p className="m-0 text-[17px] leading-relaxed text-body">
          {pillar.body}
        </p>

        {pillar.signals && signalsLabel ? (
          <div className="flex flex-col gap-2.5 border-t border-border pt-5">
            <Eyebrow tone="muted" className="text-[13px] tracking-[0.12em]">
              {signalsLabel}
            </Eyebrow>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[16px] leading-snug text-body">
              {pillar.signals.map((signal) => (
                <li key={signal} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: pillar.color }}
                  />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="mt-auto flex flex-col gap-2 border-t border-border pt-5">
          <Eyebrow className="text-[13px] tracking-[0.12em]">
            {outcomeLabel}
          </Eyebrow>
          <div className="flex items-start gap-2.5 text-[17px] leading-snug">
            <CheckIcon />
            <span>{pillar.outcome}</span>
          </div>
          {href && linkLabel ? (
            <Link
              href={href}
              className="mt-2 self-start text-[16px] font-semibold text-accent underline-offset-4 hover:underline"
            >
              {linkLabel} →
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}
