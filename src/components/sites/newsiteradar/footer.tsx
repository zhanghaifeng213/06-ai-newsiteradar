import Link from "next/link";
import type { Locale } from "@/data/site-data";

export function Footer({ locale }: { locale: Locale }) {
  const base = `/${locale}`;
  return (
    <footer
      className="mt-auto border-t"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-5 py-6 text-[12px]" style={{ color: "var(--muted)" }}>
        <span>&copy; 2026 New Site Radar</span>
        <div className="flex items-center gap-4">
          <Link href={`${base}/about`} className="hover:underline" style={{ color: "var(--ink-2)" }}>About</Link>
          <a href="mailto:support@newsiteradar.app" className="hover:underline" style={{ color: "var(--ink-2)" }}>Contact</a>
          <Link href={`${base}/privacy`} className="hover:underline" style={{ color: "var(--ink-2)" }}>Privacy</Link>
          <Link href={`${base}/terms`} className="hover:underline" style={{ color: "var(--ink-2)" }}>Terms</Link>
        </div>
      </div>
    </footer>
  );
}
