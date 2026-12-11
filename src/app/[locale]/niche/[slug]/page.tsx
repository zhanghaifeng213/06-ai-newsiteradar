import Link from "next/link";
import type { Metadata } from "next";
import { topNiches } from "@/data/site-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const keyword = decodeURIComponent(slug);
  return {
    title: `New ${keyword} websites and SaaS, updated daily · New Site Radar`,
    description: `${topNiches.find((n) => n.keyword === keyword)?.count?.toLocaleString() ?? ""} newly launched websites using "${keyword}" in their title.`,
  };
}

export function generateStaticParams() {
  return topNiches.slice(0, 20).map((n) => ({ slug: n.keyword }));
}

export default async function NicheDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const base = `/${locale}`;
  const keyword = decodeURIComponent(slug);
  const niche = topNiches.find((n) => n.keyword === keyword);
  const related = topNiches.filter((n) => n.keyword !== keyword).slice(0, 24);

  return (
    <div className="mx-auto max-w-[1200px] px-5">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 pt-6 text-[13px]" style={{ color: "var(--muted)" }}>
        <Link href={base} style={{ color: "var(--muted)" }}>New sites</Link>
        <span>/</span>
        <Link href={`${base}/niches`} style={{ color: "var(--muted)" }}>Niches</Link>
        <span>/</span>
        <span style={{ color: "var(--ink)" }}>{keyword.charAt(0).toUpperCase() + keyword.slice(1)}</span>
      </div>

      <div className="max-w-[820px] py-5 pb-6">
        <p
          className="mb-2.5 text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--signal)", fontFamily: "var(--font-mono)" }}
        >
          Updated daily
        </p>
        <h1
          className="mb-3 text-4xl font-bold leading-tight tracking-tight md:text-[40px]"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
        >
          New {keyword} websites and SaaS
        </h1>
        <p className="mb-2.5 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          {niche?.count.toLocaleString() ?? "0"} newly launched websites use &quot;{keyword}&quot; in their title.
          Here are the newest ones first. Click a site to see what it does and check when its domain
          was registered.
        </p>
        <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          These sites launched on recently registered domains. Check back daily to see who just
          launched in {keyword}.
        </p>
      </div>

      {/* Table placeholder */}
      <div
        className="mb-8 rounded-lg border p-6 text-center text-sm"
        style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}
      >
        Site listing table for &quot;{keyword}&quot; niche — {niche?.count.toLocaleString() ?? "0"} sites
      </div>

      {/* Related niches */}
      <div className="mt-10">
        <h2 className="mb-3.5 text-[22px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
          Related niches
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {related.map((n) => (
            <Link
              key={n.keyword}
              href={`${base}/niche/${n.keyword}`}
              className="flex h-7 items-center rounded px-2.5 text-sm transition-colors hover:bg-[var(--signal-soft)] hover:text-[var(--signal-deep)]"
              style={{ color: "var(--ink-2)" }}
            >
              {n.keyword}{" "}
              <span className="ml-1 text-[11px]" style={{ color: "var(--muted)" }}>
                {n.count.toLocaleString()}
              </span>
            </Link>
          ))}
        </div>
        <Link
          href={`${base}/niches`}
          className="mt-3.5 block text-sm"
          style={{ color: "var(--signal)" }}
        >
          See all top niches →
        </Link>
      </div>
    </div>
  );
}
