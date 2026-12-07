import Button from "@/components/atoms/Button";
import Eyebrow from "@/components/atoms/Eyebrow";
import Heading from "@/components/atoms/Heading";
import Section from "@/components/atoms/Section";
import PillarCard, { type Pillar } from "@/components/molecules/PillarCard";
import { href, type Locale, type RouteKey } from "@/lib/i18n";

// Las tres líneas de servicio, en la home (resumidas) y en "Servicios" (con
// las señales de que el problema existe). Misma sección, distinto detalle.

export default function PillarsSection({
  eyebrow,
  title,
  items,
  outcomeLabel,
  signalsLabel,
  cta,
  ctaHref,
  locale,
  linkLabel,
  tone = "base",
}: {
  eyebrow?: string;
  title?: string;
  items: readonly (Pillar & { routeKey?: RouteKey })[];
  locale: Locale;
  linkLabel?: string;
  outcomeLabel: string;
  signalsLabel?: string;
  cta?: string;
  ctaHref?: string;
  tone?: "base" | "alt";
}) {
  return (
    <Section tone={tone} className="flex flex-col gap-10">
      {title ? (
        <div className="flex max-w-[760px] flex-col gap-3.5">
          {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
          <Heading as="h2">{title}</Heading>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {items.map((pillar) => (
          <PillarCard
            key={pillar.index}
            pillar={pillar}
            outcomeLabel={outcomeLabel}
            signalsLabel={signalsLabel}
            href={pillar.routeKey ? href(pillar.routeKey, locale) : undefined}
            linkLabel={linkLabel}
          />
        ))}
      </div>

      {cta && ctaHref ? (
        <Button href={ctaHref} variant="outline-dark" className="self-start">
          {cta}
        </Button>
      ) : null}
    </Section>
  );
}
