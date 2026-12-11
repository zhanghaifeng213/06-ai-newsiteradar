import Link from "next/link";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "About New Site Radar · New Site Radar",
    description: "New Site Radar is an independent daily directory that tracks newly registered domains.",
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const base = `/${locale}`;

  return (
    <div className="mx-auto max-w-[760px] px-5 py-12">
      <h1 className="mb-6 text-3xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
        About New Site Radar
      </h1>

      <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        New Site Radar is an independent daily directory that tracks newly registered domains and
        highlights real websites, SaaS products, AI tools and side projects as soon as they go live.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        What we publish
      </h2>
      <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        Every day, hundreds of thousands of new domains are registered worldwide, but most remain
        empty, parked or for sale. New Site Radar filters out noise and lists launched websites with
        original content, organized by registration date, category, payment stack and trending niches.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        Who uses New Site Radar
      </h2>
      <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        Founders, indie hackers, researchers, marketers and startup scouts use New Site Radar to see
        what others are building, follow emerging niches like AI or developer tools, and read weekly
        launch trend reports.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        Data transparency
      </h2>
      <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        All listings are compiled from publicly accessible web pages. We do not collect private user
        data or require an account to browse. For details on how public website metadata and cookies
        are handled, see our{" "}
        <Link href={`${base}/privacy`} style={{ color: "var(--signal)" }}>Privacy Policy</Link> and{" "}
        <Link href={`${base}/terms`} style={{ color: "var(--signal)" }}>Terms of Service</Link>.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        Contact
      </h2>
      <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        For questions, feedback, partnership inquiries or listing removal requests, email us at{" "}
        <a href="mailto:support@newsiteradar.app" style={{ color: "var(--signal)" }}>
          support@newsiteradar.app
        </a>
        .
      </p>
    </div>
  );
}
