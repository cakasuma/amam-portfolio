import Link from "next/link";
import { usingTranslation } from "@/app/i18n";

interface FooterProps {
  lng: string;
}

// Evaluated once at build time — cacheComponents forbids runtime `new Date()`
// inside a server component without a request-data dependency.
const CURRENT_YEAR = new Date().getFullYear();

export async function Footer({ lng }: FooterProps) {
  const { t } = await usingTranslation(lng, "footer");

  return (
    <footer className="relative z-10 border-t border-border py-10 px-6 mb-24 md:mb-0">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-left">
            <span className="font-mono text-lg font-semibold tracking-tight text-foreground">
              amam<span className="text-signal">.</span>
            </span>
            <p className="text-sm text-text-muted">
              © {CURRENT_YEAR} Mustofa Amami. {t("rights-reserved")}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm">
            <a
              href="https://www.linkedin.com/in/mustofa-ghaleb-amami"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-foreground underline-offset-4 hover:underline transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/cakasuma"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-foreground underline-offset-4 hover:underline transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://x.com/cakasuma"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-muted hover:text-foreground underline-offset-4 hover:underline transition-colors"
            >
              X
            </a>
            <Link href={`/${lng}/privacy`} className="text-text-muted hover:text-foreground underline-offset-4 hover:underline transition-colors">
              {t("privacy") || "Privacy"}
            </Link>
            <Link href={`/${lng}/terms`} className="text-text-muted hover:text-foreground underline-offset-4 hover:underline transition-colors">
              {t("terms") || "Terms"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
