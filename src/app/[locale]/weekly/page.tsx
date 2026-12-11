import Link from "next/link";
import type { Metadata } from "next";
import { weeklyReports } from "@/data/site-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "Weekly new website and SaaS launch reports · New Site Radar",
    description: "Weekly summaries of newly launched websites and SaaS products.",
  };
}

export default async function WeeklyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const base = `/${locale}`;

  return (
    <div className="mx-auto max-w-[1200px] px-5">
      <div className="max-w-[820px] py-10 pb-6">
        <p
          className="mb-2.5 text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--signal)", fontFamily: "var(--font-mono)" }}
        >
          Weekly archive
        </p>
        <h1
          className="mb-3 text-4xl font-bold leading-tight tracking-tight md:text-[40px]"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
        >
          Weekly launch reports
        </h1>
        <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          Every week we summarize the newly launched websites and SaaS products spotted on New Site
          Radar: volume trends, top niches, TLD breakdown and notable launches.
        </p>
      </div>

      <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
        {weeklyReports.map((report) => (
          <Link
            key={report.id}
            href={`${base}/weekly/${report.id}`}
            className="flex flex-col gap-1.5 rounded-lg border p-4 transition-colors hover:border-[var(--signal)]"
            style={{ borderColor: "var(--line)" }}
          >
            <span className="text-lg font-bold leading-tight" style={{ fontFamily: "var(--font-mono)", color: "var(--signal-deep)" }}>
              {report.id}
            </span>
            <span className="text-[13px]" style={{ color: "var(--ink-2)" }}>
              {report.dateRange}
            </span>
            <span className="mt-1 text-sm font-semibold">
              {report.count.toLocaleString()} sites
            </span>
          </Link>
        ))}
      </div>

      <div className="mx-auto mt-11 max-w-[820px]">
        <h2 className="mb-2.5 text-xl font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
          What is included in each weekly launch report?
        </h2>
        <p className="mb-2.5 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          Each weekly edition covers every newly launched website registered from Monday to Sunday
          (UTC) that passed our content and commercialization checks. You can track week-over-week
          launch momentum, top TLDs, category distribution, trending keywords and standout new products.
        </p>
        <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          Looking for a specific topic instead of a calendar week?{" "}
          <Link href={`${base}/niches`} className="font-medium" style={{ color: "var(--signal)" }}>
            Explore top niches →
          </Link>
        </p>
      </div>
    </div>
  );
}
