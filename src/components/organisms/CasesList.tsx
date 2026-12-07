import Section from "@/components/atoms/Section";
import CaseCard from "@/components/molecules/CaseCard";
import SectionHeader from "@/components/molecules/SectionHeader";
import type { Content } from "@/content";
import { href, type Locale } from "@/lib/i18n";

// Los casos van en dos grupos separados: lo que ha hecho Exciclo y lo que su
// fundador hizo antes en otras organizaciones. Mezclarlos haría pasar la
// trayectoria personal por contratos de la empresa.
const GROUPS = ["exciclo", "prior"] as const;

export default function CasesList({
  content,
  locale,
}: {
  content: Content;
  locale: Locale;
}) {
  const { cases } = content;

  return (
    <>
      {GROUPS.map((kind) => {
        const items = cases.items.filter((item) => item.kind === kind);
        if (items.length === 0) return null;
        const group = cases.groups[kind];

        return (
          <Section key={kind} className="flex flex-col gap-6">
            <SectionHeader title={group.title}>
              <p className="m-0 text-lg leading-relaxed text-body">
                {group.lead}
              </p>
            </SectionHeader>
            {items.map((item) => (
              <CaseCard
                key={item.slug}
                item={item}
                scaleLabel={cases.scaleLabel}
                kindLabel={cases.kindLabels[item.kind]}
                roleLabel={cases.roleLabel}
                readMore={cases.readMore}
                href={item.hasPage ? href("caseComex", locale) : undefined}
              />
            ))}
          </Section>
        );
      })}
    </>
  );
}
