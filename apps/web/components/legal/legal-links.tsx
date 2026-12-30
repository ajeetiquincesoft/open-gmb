import Link from "next/link";
import { useTranslations } from "next-intl";
import { LEGAL_PAGES } from "../../lib/legal";

/** Privacy and Terms links: the sign-in page and the app sidebar. */
export function LegalLinks({ className = "justify-center text-sm" }: { className?: string; hideContact?: boolean }) {
  const t = useTranslations("common");
  return (
    <nav aria-label={t("legal")} className={`flex flex-wrap gap-x-4 gap-y-1 ${className}`}>
      {LEGAL_PAGES.map((p) => (
        <Link key={p.href} href={p.href} className="text-muted-foreground underline underline-offset-2 hover:text-foreground">
          {t(p.key)}
        </Link>
      ))}
    </nav>
  );
}
