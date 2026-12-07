import Button from "@/components/atoms/Button";
import Eyebrow from "@/components/atoms/Eyebrow";
import Heading from "@/components/atoms/Heading";
import Section from "@/components/atoms/Section";
import CheckList from "@/components/molecules/CheckList";
import type { Content } from "@/content";
import { anchorHref, anchorId, type Locale } from "@/lib/i18n";

// Sin precio publicado: por dónde se empieza (el Assessment), qué pasa si el
// cliente ya sabe qué necesita y cómo sigue la relación (Exciclo Continuo).
export default function EngagementSection({
  content,
  locale,
}: {
  content: Content;
  locale: Locale;
}) {
  const { engagement } = content.home;

  return (
    <Section id={anchorId("engagement", locale)} className="flex flex-col gap-10">
      <Heading as="h2">{engagement.title}</Heading>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-6 rounded-[20px] border-[1.5px] border-ink bg-surface p-8 sm:p-10 lg:col-span-7">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex flex-col gap-1.5">
              <Eyebrow tone="muted" className="tracking-[0.12em]">
                {engagement.eyebrow}
              </Eyebrow>
              <div className="font-display text-[44px] font-bold leading-none sm:text-[60px]">
                {engagement.entryTitle}
              </div>
            </div>
            <div className="text-[17px] text-body sm:pb-2">{engagement.entrySubtitle}</div>
          </div>

          <div className="flex flex-col gap-3 border-t border-border pt-6">
            <Eyebrow className="text-[13px] tracking-[0.12em]">
              {engagement.includesLabel}
            </Eyebrow>
            <CheckList items={engagement.includes} />
          </div>

          <div className="text-[15px] font-medium text-muted">
            {engagement.note}
          </div>

          <Button href={anchorHref("contact", locale)} className="self-start">
            {engagement.cta}
          </Button>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="flex flex-1 flex-col gap-2.5 rounded-[20px] bg-surface-alt p-8">
            <div className="font-display text-2xl font-bold">
              {engagement.asideTitle}
            </div>
            <p className="m-0 text-[17px] leading-relaxed text-body">
              {engagement.asideBody}
            </p>
          </div>

          {/* Exciclo Continuo: el ciclo deja de ser un techo y pasa a ser la
              punto de partida de una relación mensual. */}
          <div className="flex flex-1 flex-col gap-2.5 rounded-[20px] bg-accent p-8 text-white">
            <Eyebrow tone="light" className="text-[13px] tracking-[0.12em]">
              {engagement.continuousEyebrow}
            </Eyebrow>
            <div className="font-display text-2xl font-bold">
              {engagement.continuousTitle}
            </div>
            <p className="m-0 text-[17px] leading-relaxed text-accent-tint">
              {engagement.continuousBody}
            </p>
            <div className="mt-auto pt-2 font-semibold">
              {engagement.continuousNote}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
