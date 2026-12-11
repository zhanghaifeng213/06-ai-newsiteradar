import Link from "next/link";
import type { Metadata } from "next";
import { collections, categories } from "@/data/site-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = collections.find((c) => c.slug === slug);
  return {
    title: col ? `${col.name} · New Site Radar` : "Collection · New Site Radar",
    description: col?.description ?? "",
  };
}

export function generateStaticParams() {
  return collections.map((col) => ({ slug: col.slug }));
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const base = `/${locale}`;
  const col = collections.find((c) => c.slug === slug);

  if (!col) {
    return (
      <div className="mx-auto max-w-[1200px] px-5 py-10">
        <h1 className="text-2xl font-bold">Collection not found</h1>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1200px] px-5">
      <div className="flex items-center gap-2 pt-6 text-[13px]" style={{ color: "var(--muted)" }}>
        <Link href={base} style={{ color: "var(--muted)" }}>New sites</Link>
        <span>/</span>
        <Link href={`${base}/categories`} style={{ color: "var(--muted)" }}>Categories</Link>
        <span>/</span>
        <span style={{ color: "var(--ink)" }}>{col.name}</span>
      </div>

      <div className="max-w-[820px] py-5 pb-6">
        <p
          className="mb-2.5 text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--signal)", fontFamily: "var(--font-mono)" }}
        >
          {col.badge} · {col.count.toLocaleString()} sites · +{col.delta7d.toLocaleString()} (7d)
        </p>
        <h1
          className="mb-3 text-4xl font-bold leading-tight tracking-tight md:text-[40px]"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
        >
          {col.name}
        </h1>
        <p className="mb-3 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          {col.description}
        </p>
        <Link
          href={`${base}/?category=${slug}`}
          className="text-sm font-medium"
          style={{ color: "var(--signal)" }}
        >
          Browse collection →
        </Link>
      </div>

      <div
        className="mb-8 rounded-lg border p-6 text-center text-sm"
        style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}
      >
        Site listing table for {col.name} — {col.count.toLocaleString()} sites
      </div>

      <div className="mt-10">
        <h2 className="mb-3.5 text-[22px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
          All categories &amp; collections
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`${base}/category/${c.slug}`}
              className="flex h-7 items-center rounded px-2.5 text-sm transition-colors hover:bg-[var(--signal-soft)] hover:text-[var(--signal-deep)]"
              style={{ color: "var(--ink-2)" }}
            >
              {c.name}{" "}
              <span className="ml-1 text-[11px]" style={{ color: "var(--muted)" }}>
                {c.count.toLocaleString()}
              </span>
            </Link>
          ))}
        </div>
        <Link
          href={`${base}/categories`}
          className="mt-3.5 block text-sm"
          style={{ color: "var(--signal)" }}
        >
          See all categories →
        </Link>
      </div>
    </div>
  );
}
