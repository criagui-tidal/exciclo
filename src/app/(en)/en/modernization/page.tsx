import type { Metadata } from "next";

import ModernizationTemplate from "@/components/templates/ModernizationTemplate";
import { getContent } from "@/content";
import { pageMetadata } from "@/lib/site";

const locale = "en" as const;
const routeKey = "modernization" as const;

export const metadata: Metadata = pageMetadata({
  locale,
  routeKey,
  ...getContent(locale).modernization.meta,
});

export default function Page() {
  return <ModernizationTemplate locale={locale} />;
}
