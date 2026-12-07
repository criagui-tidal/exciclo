import PageHero from "@/components/molecules/PageHero";
import StatementBand from "@/components/molecules/StatementBand";
import ListCardSection from "@/components/organisms/ListCardSection";
import PageShell from "@/components/templates/PageShell";
import { getContent } from "@/content";
import { anchorHref, href, type Locale } from "@/lib/i18n";

export default function ModernizationTemplate({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const { modernization } = content;

  return (
    <PageShell content={content} locale={locale} routeKey="modernization">
      <PageHero
        content={modernization.hero}
        primaryHref={anchorHref("contact", locale)}
        secondaryHref={href("assessment", locale)}
      />
      <ListCardSection
        eyebrow={modernization.columns.eyebrow}
        title={modernization.columns.title}
        items={modernization.columns.items}
        tone="alt"
      />
      <StatementBand
        lead={modernization.statement.lead}
        emphasis={modernization.statement.emphasis}
        image="/img/band-problema.jpg"
      />
    </PageShell>
  );
}
