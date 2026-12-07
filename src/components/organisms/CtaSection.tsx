import Heading from "@/components/atoms/Heading";
import ContactLinks from "@/components/molecules/ContactLinks";
import ContactForm from "@/components/organisms/ContactForm";
import type { Content } from "@/content";
import { anchorId, type Locale } from "@/lib/i18n";

export default function CtaSection({
  content,
  locale,
}: {
  content: Content;
  locale: Locale;
}) {
  const cta = content.home.cta;

  return (
    <section
      id={anchorId("contact", locale)}
      className="scroll-mt-24 px-6 py-10 sm:px-10 lg:px-[120px]"
    >
      <div className="grid grid-cols-1 items-start gap-10 rounded-[28px] bg-accent px-6 py-12 text-white sm:px-12 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <div className="flex flex-col gap-4 lg:sticky lg:top-28">
          <Heading as="h2" tone="white">
            {cta.title}
          </Heading>
          <p className="m-0 text-lg leading-relaxed text-accent-tint">
            {cta.lead}
          </p>
          <p className="m-0 text-[15px] font-medium text-accent-tint">
            {cta.note}
          </p>
          <div className="mt-4 flex flex-col gap-3.5">
            <p className="m-0 text-[15px] font-semibold text-white">
              {content.contact.or}
            </p>
            <ContactLinks labels={content.contact} />
          </div>
        </div>
        <ContactForm labels={content.form} />
      </div>
    </section>
  );
}
