import Link from "next/link";
import type { Metadata } from "next";
import { categories, collections } from "@/data/site-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "Website categories & curated collections · New Site Radar",
    description: "Browse newly launched websites by category or curated collection.",
  };
}

function formatCount(n: number): string {
  return n.toLocaleString();
}

export default async function CategoriesPage({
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
          Updated daily
        </p>
        <h1
          className="mb-3 text-4xl font-bold leading-tight tracking-tight md:text-[40px]"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
        >
          Browse by category
        </h1>
        <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          Every newly launched website is classified into a product category, target audience and
          pricing model. Pick a category or curated collection below to see its newest launches.
        </p>
      </div>

      {/* Product categories */}
      <div className="mt-7">
        <div className="mb-3.5 flex items-baseline justify-between gap-3">
          <h2 className="text-[22px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
            Product categories
          </h2>
          <span className="text-[13px]" style={{ color: "var(--ink-2)" }}>
            {categories.length} active categories
          </span>
        </div>
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`${base}/category/${cat.slug}`}
              className="flex h-full flex-col gap-2 rounded-lg border p-4 transition-colors hover:border-[var(--signal)]"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="flex items-baseline justify-between gap-2.5">
                <span className="text-base font-bold">{cat.name}</span>
                <span className="flex items-center gap-1.5 whitespace-nowrap text-[13px]" style={{ color: "var(--signal-deep)" }}>
                  {formatCount(cat.count)}
                  <span
                    className="rounded px-1 py-px text-[11px] font-semibold"
                    style={{ background: "var(--signal-soft)", color: "var(--signal-deep)" }}
                  >
                    +{formatCount(cat.delta7d)} 7d
                  </span>
                </span>
              </div>
              <p className="flex-1 text-[13px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                {cat.description}
              </p>
              <div className="mt-0.5">
                <div className="h-1 overflow-hidden rounded-sm" style={{ background: "#edf1f4" }}>
                  <div
                    className="h-full rounded-sm"
                    style={{
                      background: "var(--signal)",
                      width: `${Math.min(100, (cat.count / 50000) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Curated collections */}
      <div className="mt-7">
        <div className="mb-3.5 flex items-baseline justify-between gap-3">
          <h2 className="text-[22px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
            Curated collections
          </h2>
          <span className="text-[13px]" style={{ color: "var(--ink-2)" }}>
            High-signal products (quality 2.0+)
          </span>
        </div>
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
          {collections.map((col) => (
            <Link
              key={col.slug}
              href={`${base}/collection/${col.slug}`}
              className="flex h-full flex-col gap-2 rounded-lg border p-4 transition-colors hover:border-[var(--signal)]"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider"
                  style={{ color: "var(--ink-2)", background: "#eef1f4" }}
                >
                  {col.badge}
                </span>
              </div>
              <h3 className="text-[17px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
                {col.name}
              </h3>
              <p className="flex-1 text-[13px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                {col.description}
              </p>
              <span className="flex items-center gap-1.5 text-[13px]" style={{ color: "var(--signal-deep)" }}>
                {formatCount(col.count)}
                <span
                  className="rounded px-1 py-px text-[11px] font-semibold"
                  style={{ background: "var(--signal-soft)", color: "var(--signal-deep)" }}
                >
                  +{formatCount(col.delta7d)} 7d
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
