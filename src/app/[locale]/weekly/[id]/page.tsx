import Link from "next/link";
import type { Metadata } from "next";
import { weeklyReports, weeklyDetail } from "@/data/site-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  return {
    title: `New websites launched in ${id} · New Site Radar`,
    description: `Weekly launch report for ${id}.`,
  };
}

export function generateStaticParams() {
  return weeklyReports.map((r) => ({ id: r.id }));
}

export default async function WeeklyDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const base = `/${locale}`;
  const report = weeklyReports.find((r) => r.id === id);
  const detail = id === weeklyDetail.id ? weeklyDetail : null;

  if (!report) {
    return (
      <div className="mx-auto max-w-[1200px] px-5 py-10">
        <h1 className="text-2xl font-bold">Report not found</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-5">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 pt-6 text-[13px]" style={{ color: "var(--muted)" }}>
        <Link href={base} style={{ color: "var(--muted)" }}>New sites</Link>
        <span>/</span>
        <Link href={`${base}/weekly`} style={{ color: "var(--muted)" }}>Weekly</Link>
        <span>/</span>
        <span style={{ color: "var(--ink)" }}>{id}</span>
      </div>

      <div className="max-w-[820px] py-5 pb-6">
        <p
          className="mb-2.5 text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--signal)", fontFamily: "var(--font-mono)" }}
        >
          {report.dateRange}
        </p>
        <h1
          className="mb-3 text-4xl font-bold leading-tight tracking-tight md:text-[40px]"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
        >
          Weekly Launch Report: {id}
        </h1>
        <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          {report.count.toLocaleString()} newly launched websites went live on domains registered
          during {id}. Browse all sites from this week →
        </p>
      </div>

      {detail && (
        <>
          {/* KPIs */}
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            <div className="flex flex-col gap-2 rounded-lg border p-4" style={{ borderColor: "var(--line)" }}>
              <span className="font-mono text-xs uppercase tracking-wider" style={{ color: "var(--muted)" }}>
                New sites launched
              </span>
              <span className="font-mono text-[32px] font-bold leading-none" style={{ color: "var(--signal-deep)" }}>
                {detail.totalSites.toLocaleString()}
              </span>
              <span className="text-[13px]" style={{ color: "var(--ink-2)" }}>
                {detail.changePercent}% vs prior week
              </span>
            </div>
          </div>

          {/* Top TLDs */}
          <div className="mt-9">
            <h2 className="mb-3.5 text-[22px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Top TLDs
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {detail.topTlds.map((tld) => (
                <span
                  key={tld.name}
                  className="flex h-7 items-center rounded border px-2.5 text-sm"
                  style={{ borderColor: "var(--line-strong)" }}
                >
                  {tld.name}{" "}
                  <span className="ml-1.5 text-[11px]" style={{ color: "var(--muted)" }}>
                    {tld.count.toLocaleString()}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* By category */}
          <div className="mt-9">
            <h2 className="mb-3.5 text-[22px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              By category
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {detail.byCategory.map((cat) => (
                <span
                  key={cat.name}
                  className="flex h-7 items-center rounded border px-2.5 text-sm"
                  style={{ borderColor: "var(--line-strong)" }}
                >
                  {cat.name}{" "}
                  <span className="ml-1.5 text-[11px]" style={{ color: "var(--muted)" }}>
                    {cat.count.toLocaleString()}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Top niches */}
          <div className="mt-9">
            <h2 className="mb-3.5 text-[22px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Top niches this week
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {detail.topNiches.map((n) => (
                <Link
                  key={n.keyword}
                  href={`${base}/niche/${n.keyword}`}
                  className="flex h-7 items-center rounded border px-2.5 text-sm transition-colors hover:border-[var(--signal)] hover:bg-[var(--signal-soft)] hover:text-[var(--signal-deep)]"
                  style={{ borderColor: "var(--line-strong)" }}
                >
                  {n.keyword}{" "}
                  <span className="ml-1.5 text-[11px]" style={{ color: "var(--muted)" }}>
                    {n.count.toLocaleString()}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Top phrases */}
          <div className="mt-9">
            <h2 className="mb-3.5 text-[22px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Top product phrases
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {detail.topPhrases.map((p) => (
                <Link
                  key={p.phrase}
                  href={`${base}/niche/${encodeURIComponent(p.phrase)}`}
                  className="flex h-7 items-center rounded border px-2.5 text-sm transition-colors hover:border-[var(--signal)] hover:bg-[var(--signal-soft)] hover:text-[var(--signal-deep)]"
                  style={{ borderColor: "var(--line-strong)" }}
                >
                  {p.phrase}{" "}
                  <span className="ml-1.5 text-[11px]" style={{ color: "var(--muted)" }}>
                    {p.count.toLocaleString()}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Standout launches placeholder */}
      <div className="mt-9">
        <h2 className="mb-3.5 text-[22px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
          Standout launches this week
        </h2>
        <div
          className="rounded-lg border p-6 text-center text-sm"
          style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}
        >
          Site listing table for standout launches in {id}
        </div>
      </div>
    </div>
  );
}
