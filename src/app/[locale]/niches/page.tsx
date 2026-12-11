import Link from "next/link";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "Top niches of new websites and SaaS · New Site Radar",
    description: "The 50 most common keywords in titles of newly launched websites.",
  };
}

export default async function NichesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const base = `/${locale}`;

  const { topNiches } = await import("@/data/site-data");

  return (
    <div className="mx-auto max-w-[1200px] px-5">
      <div className="max-w-[820px] py-10 pb-6">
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
          What are people building right now?
        </h1>
        <p className="mb-2.5 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          These are the 50 most common keywords in the titles of newly launched websites, counted
          across every site in our list. The number shows how many new sites use the word. Click a
          niche to browse its sites, newest first.
        </p>
        <p className="mb-4 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          Right now the busiest niches are ai, video, software.
        </p>
        <p className="text-xs" style={{ color: "var(--muted)" }}>
          Last updated 2026-12-11 13:52 UTC
        </p>
      </div>

      {/* Period tabs */}
      <div
        className="mb-4 inline-flex gap-1 rounded-[10px] p-1"
        style={{ background: "#eef1f4" }}
      >
        <span
          className="rounded-[7px] bg-white px-3.5 py-1.5 text-sm font-medium shadow-sm"
          style={{ color: "var(--signal-deep)" }}
        >
          All time
        </span>
        <Link
          href={`${base}/niches?period=7d`}
          className="rounded-[7px] px-3.5 py-1.5 text-sm font-medium"
          style={{ color: "var(--ink-2)" }}
        >
          Last 7 days
        </Link>
        <Link
          href={`${base}/niches?period=rising`}
          className="rounded-[7px] px-3.5 py-1.5 text-sm font-medium"
          style={{ color: "var(--ink-2)" }}
        >
          Rising
        </Link>
        <Link
          href={`${base}/niches?period=phrases`}
          className="rounded-[7px] px-3.5 py-1.5 text-sm font-medium"
          style={{ color: "var(--ink-2)" }}
        >
          Phrases
        </Link>
      </div>

      {/* Niche grid */}
      <div className="grid gap-2.5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
        {topNiches.map((niche) => (
          <Link
            key={niche.keyword}
            href={`${base}/niche/${niche.keyword}`}
            className="grid items-baseline gap-x-2.5 gap-y-0 rounded-lg border px-3.5 py-3 transition-colors hover:border-[var(--signal)]"
            style={{ borderColor: "var(--line)", gridTemplateColumns: "auto minmax(0, 1fr) auto" }}
          >
            <span className="min-w-[22px] text-[11px]" style={{ color: "var(--muted)" }}>
              {niche.rank}.
            </span>
            <span className="min-w-0 truncate text-[15px] font-semibold">{niche.keyword}</span>
            <span className="flex items-center gap-1.5 whitespace-nowrap text-[13px]" style={{ color: "var(--signal-deep)" }}>
              {niche.count.toLocaleString()}
            </span>
            <div className="col-span-full mt-0.5 h-1 overflow-hidden rounded-sm" style={{ background: "#edf1f4" }}>
              <div
                className="h-full rounded-sm"
                style={{
                  background: "var(--signal)",
                  width: `${Math.min(100, (niche.count / 20529) * 100)}%`,
                }}
              />
            </div>
          </Link>
        ))}
      </div>

      {/* About block */}
      <div className="mx-auto mt-11 max-w-[820px]">
        <h2 className="mb-2.5 text-xl font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
          How to use niche rankings to spot opportunities
        </h2>
        <p className="mb-2.5 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          Newly registered domains are one of the earliest public signals of what founders and indie
          hackers are building. Comparing all-time volume with the 7-day and Rising views helps
          separate mature markets from fast-emerging product waves.
        </p>
        <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          Use Phrases to explore specific two-word product categories, or check our weekly launch
          reports to see how overall launch volume and domain extensions shift from week to week.{" "}
          <Link href={`${base}/weekly`} className="font-medium" style={{ color: "var(--signal)" }}>
            Browse weekly reports →
          </Link>
        </p>
      </div>
    </div>
  );
}
