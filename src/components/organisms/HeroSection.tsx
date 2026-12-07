import Image from "next/image";

import Button from "@/components/atoms/Button";
import Eyebrow from "@/components/atoms/Eyebrow";
import Heading from "@/components/atoms/Heading";
import CycleRing from "@/components/molecules/CycleRing";
import PriceBadge from "@/components/molecules/PriceBadge";
import type { Content } from "@/content";
import { anchorHref, type Locale } from "@/lib/i18n";

// Banner principal a todo ancho. La foto va debajo de un degradado ink que es
// casi opaco a la izquierda, donde está el texto, y se abre hacia la derecha:
// así el contraste del titular no depende de la foto y la ciudad se sigue
// viendo detrás del anillo.

export default function HeroSection({
  content,
  locale,
}: {
  content: Content;
  locale: Locale;
}) {
  const { hero, cycle, engagement } = content.home;

  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src="/img/hero-ciudad.jpg"
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/85 to-ink/45"
      />

      <div className="grid grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-[120px] lg:py-24 lg:min-h-[760px]">
        <div className="flex flex-col gap-7">
          <Eyebrow tone="light">{hero.eyebrow}</Eyebrow>
          <Heading as="h1" tone="white">
            {hero.titleLead}{" "}
            <span className="text-brand-teal">{hero.titleAccent}</span>
          </Heading>
          <div className="flex max-w-[580px] flex-col gap-4">
            {hero.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="m-0 text-lg leading-relaxed text-white/85 sm:text-xl"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <Button href={anchorHref("contact", locale)}>
              {hero.ctaPrimary}
            </Button>
            <Button href={anchorHref("cycle", locale)} variant="outline-light">
              {hero.ctaSecondary}
            </Button>
          </div>

          <dl className="m-0 mt-4 grid grid-cols-1 gap-6 border-t border-white/20 pt-7 sm:grid-cols-3">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="m-0 font-display text-[34px] font-bold leading-none text-white">
                  {stat.value}
                </dd>
                <dd className="m-0 text-[15px] leading-snug text-white/75">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* El anillo va sobre una tarjeta clara: sus rótulos están pensados
            para fondo claro y así se leen igual sobre cualquier foto. */}
        <div className="flex flex-col items-center gap-5 rounded-[32px] bg-surface/95 p-6 text-ink shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur sm:p-8">
          <CycleRing
            content={cycle.ring}
            className="w-full max-w-[360px] lg:max-w-[420px]"
          />
          <PriceBadge
            label={engagement.eyebrow}
            amount={engagement.entryTitle}
            per={engagement.entrySubtitle}
          />
        </div>
      </div>
    </section>
  );
}
