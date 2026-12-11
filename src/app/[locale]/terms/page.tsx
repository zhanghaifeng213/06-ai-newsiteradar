import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "Terms of Service · New Site Radar",
    description: "Terms of service for New Site Radar.",
  };
}

export default async function TermsPage() {
  return (
    <div className="mx-auto max-w-[760px] px-5 py-12">
      <h1 className="mb-6 text-3xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
        Terms of Service
      </h1>

      <p className="mb-4 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        Last updated: December 2026
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        Use of the site
      </h2>
      <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        New Site Radar provides a directory of newly launched websites for informational purposes.
        You may browse and search the listings freely. You may not scrape, reproduce, or
        redistribute the listings in bulk without prior written consent.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        Accuracy
      </h2>
      <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        Listings are generated automatically from publicly available data. We do not guarantee the
        accuracy, completeness, or suitability of any listing. Third-party websites linked from this
        site are not under our control.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        Removal requests
      </h2>
      <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        If you own a website listed on New Site Radar and would like it removed, email us at{" "}
        <a href="mailto:support@newsiteradar.app" style={{ color: "var(--signal)" }}>
          support@newsiteradar.app
        </a>{" "}
        and we will process your request.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        Disclaimer
      </h2>
      <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        This service is provided &quot;as is&quot; without warranty of any kind. Use of the site is at
        your own risk.
      </p>
    </div>
  );
}
