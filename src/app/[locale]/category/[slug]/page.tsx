import Link from "next/link";
import type { Metadata } from "next";
import { categories } from "@/data/site-data";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = categories.find((c) => c.slug === slug);
  return {
    title: cat ? `New ${cat.name} launched on fresh domains · New Site Radar` : "Category · New Site Radar",
    description: cat?.description ?? "",
  };
}

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const base = `/${locale}`;
  const cat = categories.find((c) => c.slug === slug);

  if (!cat) {
    return (
      <div className="mx-auto max-w-[1200px] px-5 py-10">
        <h1 className="text-2xl font-bold">Category not found</h1>
      </div>
    );
  }

  const otherCats = categories.filter((c) => c.slug !== slug);

  return (
    <div className="mx-auto max-w-[1200px] px-5">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 pt-6 text-[13px]" style={{ color: "var(--muted)" }}>
        <Link href={base} style={{ color: "var(--muted)" }}>New sites</Link>
        <span>/</span>
        <Link href={`${base}/categories`} style={{ color: "var(--muted)" }}>Categories</Link>
        <span>/</span>
        <span style={{ color: "var(--ink)" }}>{cat.name}</span>
      </div>

      <div className="max-w-[820px] py-5 pb-6">
        <p
          className="mb-2.5 text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--signal)", fontFamily: "var(--font-mono)" }}
        >
          Updated daily · {cat.count.toLocaleString()} sites · +{cat.delta7d.toLocaleString()} (7d)
        </p>
        <h1
          className="mb-3 text-4xl font-bold leading-tight tracking-tight md:text-[40px]"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
        >
          New {cat.name} launched on fresh domains
        </h1>
        <p className="mb-3 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          {cat.description}
        </p>
        <Link
          href={`${base}/?category=${slug}`}
          className="text-sm font-medium"
          style={{ color: "var(--signal)" }}
        >
          Filter with more options →
        </Link>
      </div>

      {/* Table placeholder */}
      <div
        className="mb-8 rounded-lg border p-6 text-center text-sm"
        style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}
      >
        Site listing table for {cat.name} — {cat.count.toLocaleString()} sites
      </div>

      {/* More categories */}
      <div className="mt-10">
        <h2 className="mb-3.5 text-[22px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>
          More categories &amp; collections
        </h2>
        <div className="flex flex-wrap gap-1.5">
          {otherCats.map((c) => (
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
