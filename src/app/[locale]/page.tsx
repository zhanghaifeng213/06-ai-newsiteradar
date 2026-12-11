import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  await params;
  return {
    title: "New Site Radar — New Websites and SaaS Launched Daily",
    description:
      "A daily list of new websites and SaaS products that just launched on newly registered domains.",
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  await params;

  return (
    <div className="mx-auto max-w-[1200px] px-5">
      {/* Hero */}
      <div className="max-w-[820px] py-10">
        <p
          className="mb-2.5 text-xs font-medium uppercase tracking-wider"
          style={{ color: "var(--signal)", fontFamily: "var(--font-mono)" }}
        >
          Updated daily
        </p>
        <h1
          className="mb-3 text-4xl font-bold leading-tight tracking-tight md:text-[44px]"
          style={{ fontFamily: "var(--font-display)", letterSpacing: "-0.025em" }}
        >
          New websites going live, every day
        </h1>
        <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          A daily list of websites that just launched on newly registered domains. Discover new SaaS
          products, startups and side projects, follow a niche like AI or video, and see what other
          people are building.
        </p>

        {/* Stats */}
        <div className="mb-8 flex gap-8">
          <div>
            <div className="text-2xl font-bold" style={{ color: "var(--signal-deep)", fontFamily: "var(--font-mono)" }}>
              180,122
            </div>
            <div className="text-xs" style={{ color: "var(--muted)" }}>Sites found</div>
          </div>
          <div>
            <div className="text-2xl font-bold" style={{ color: "var(--signal-deep)", fontFamily: "var(--font-mono)" }}>
              1,161,829
            </div>
            <div className="text-xs" style={{ color: "var(--muted)" }}>Domains tracked</div>
          </div>
        </div>
      </div>

      {/* Filter bar placeholder */}
      <div
        className="mb-6 rounded-lg border p-4"
        style={{ borderColor: "var(--line)", background: "#fafbfc" }}
      >
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            placeholder="Search domain or title"
            className="rounded-md border px-3 py-2 text-sm outline-none focus:border-[var(--signal)]"
            style={{ borderColor: "var(--line)", minWidth: 200 }}
          />
          <select
            className="rounded-md border px-3 py-2 text-sm"
            style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}
          >
            <option>Category: All</option>
            <option>AI Tool</option>
            <option>SaaS</option>
            <option>DevTool</option>
            <option>Utility</option>
            <option>Ecommerce</option>
            <option>Agency</option>
            <option>Fintech</option>
            <option>Education</option>
            <option>Community</option>
            <option>Media</option>
            <option>Blog</option>
            <option>Gaming</option>
            <option>Lifestyle</option>
            <option>Local Biz</option>
          </select>
          <select
            className="rounded-md border px-3 py-2 text-sm"
            style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}
          >
            <option>Audience: All</option>
            <option>B2B</option>
            <option>Developer</option>
            <option>Creator</option>
            <option>B2C</option>
          </select>
          <select
            className="rounded-md border px-3 py-2 text-sm"
            style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}
          >
            <option>TLD: All</option>
            <option>.ai</option>
            <option>.com</option>
            <option>.io</option>
            <option>.app</option>
            <option>.dev</option>
          </select>
          <select
            className="rounded-md border px-3 py-2 text-sm"
            style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}
          >
            <option>Sort: Newest</option>
            <option>Top Quality</option>
          </select>
        </div>
      </div>

      {/* Site listing table placeholder */}
      <div
        className="mb-8 rounded-lg border p-6 text-center text-sm"
        style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}
      >
        Site listing table — data loads from API in production. See <code className="font-mono text-xs">/en/category/ai-tools</code> for a populated example.
      </div>

      {/* FAQ */}
      <div className="mx-auto max-w-[820px] py-10">
        <h2 className="mb-6 text-xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
          What is New Site Radar?
        </h2>
        <p className="mb-6 text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          Every day, hundreds of thousands of new domain names are registered. Hidden among them are
          the first websites of new SaaS products, AI tools, online shops and startups, often days or
          weeks before anyone writes about them.
        </p>
        <p className="text-[15px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
          New Site Radar tracks real websites launching on newly registered domains. Filter by
          keyword, category, TLD, payment stack, language or registration date, follow rising niches,
          and read weekly launch reports.
        </p>

        <h3 className="mb-4 mt-8 text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
          Who uses it
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: "Founders and indie hackers", desc: "See what other people are launching in your space before they show up on Product Hunt or in search results." },
            { title: "Competitor and market research", desc: "Follow a keyword like \"ai\", \"video\" or \"crm\" and watch new competitors appear day by day." },
            { title: "Investors and startup scouts", desc: "Find brand-new startups and SaaS products in their first week online, long before they raise money." },
            { title: "Marketers, SEOs and agencies", desc: "Discover fresh websites that may need content, backlinks, design or growth help." },
          ].map((item) => (
            <div key={item.title} className="rounded-lg border p-4" style={{ borderColor: "var(--line)" }}>
              <h4 className="mb-1 text-sm font-semibold">{item.title}</h4>
              <p className="text-[13px] leading-relaxed" style={{ color: "var(--ink-2)" }}>{item.desc}</p>
            </div>
          ))}
        </div>

        <h3 className="mb-4 mt-8 text-lg font-bold" style={{ fontFamily: "var(--font-display)" }}>
          How a site gets on the list
        </h3>
        <div className="space-y-4">
          {[
            { step: "1", title: "New domains every day", desc: "Hundreds of thousands of domain names are registered every day. Most of them stay empty, get parked or are put up for sale." },
            { step: "2", title: "We visit each one in its first week", desc: "New Site Radar checks every newly registered domain shortly after registration to see whether a real website has gone live." },
            { step: "3", title: "Only real products are listed", desc: "The list features launched websites with their own content. Placeholders, parked pages, copy-paste site farms, gambling and adult sites are left out." },
          ].map((item) => (
            <div key={item.step} className="flex gap-4 rounded-lg border p-4" style={{ borderColor: "var(--line)" }}>
              <div
                className="flex h-8 w-8 flex-none items-center justify-center rounded-full text-sm font-bold"
                style={{ background: "var(--signal-soft)", color: "var(--signal-deep)" }}
              >
                {item.step}
              </div>
              <div>
                <h4 className="mb-1 text-sm font-semibold">{item.title}</h4>
                <p className="text-[13px] leading-relaxed" style={{ color: "var(--ink-2)" }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
