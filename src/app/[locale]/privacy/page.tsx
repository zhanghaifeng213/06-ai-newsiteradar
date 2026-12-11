import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "Privacy Policy · New Site Radar",
    description: "Privacy policy for New Site Radar.",
  };
}

export default async function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[760px] px-5 py-12">
      <h1 className="mb-6 text-3xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
        Privacy Policy
      </h1>

      <p className="mb-4 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        Last updated: December 2026
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        What we collect
      </h2>
      <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        New Site Radar does not require an account to browse. We do not collect personal data. We use
        anonymous analytics (Google Analytics) to understand how visitors use the site. We may use
        cookies for analytics and advertising purposes.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        Third-party services
      </h2>
      <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        We display advertisements through Google AdSense. Google and its partners may use cookies to
        serve ads based on your prior visits to this or other websites. You can opt out of
        personalised advertising by visiting Google Ads Settings.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        Data we publish
      </h2>
      <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        All listings on New Site Radar are compiled from publicly accessible web pages. We publish
        domain names, page titles, descriptions, and metadata that is publicly available. If you
        believe your site is listed in error, please contact us.
      </p>

      <h2 className="mb-3 mt-8 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
        Contact
      </h2>
      <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        For privacy-related questions, email us at{" "}
        <a href="mailto:support@newsiteradar.app" style={{ color: "var(--signal)" }}>
          support@newsiteradar.app
        </a>
        .
      </p>
    </div>
  );
}
