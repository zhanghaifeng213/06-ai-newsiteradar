export interface SiteListing {
  domain: string;
  list_date: string;
  final_url: string;
  title: string;
  description: string;
  has_pricing: boolean;
  pricing_url: string;
  og_image?: string;
  favicon?: string;
  site_lang: string;
  category?: string;
  ml_category?: string;
  quality_score: number;
  audience?: string;
  monetization?: string;
  payments?: string[];
  socials?: Record<string, string>;
  first_qualified_at: string;
}

export interface CategoryInfo {
  slug: string;
  name: string;
  count: number;
  delta7d: number;
  description: string;
}

export interface NicheInfo {
  keyword: string;
  count: number;
  rank: number;
}

export interface WeeklyReport {
  id: string;
  dateRange: string;
  count: number;
}

export interface WeeklyDetail {
  id: string;
  dateRange: string;
  totalSites: number;
  changePercent: number;
  topTlds: { name: string; count: number }[];
  byCategory: { name: string; count: number }[];
  topNiches: { keyword: string; count: number }[];
  topPhrases: { phrase: string; count: number }[];
  standouts: SiteListing[];
}

export const categories: CategoryInfo[] = [
  { slug: "ai-tools", name: "AI Tools", count: 20999, delta7d: 3478, description: "AI generators, workflow agents, wrappers and vertical copilots that just went live on newly registered domains." },
  { slug: "saas", name: "SaaS", count: 49827, delta7d: 9320, description: "Cloud software and subscription products launching from indie founders and startups, sorted by newest registration first." },
  { slug: "devtools", name: "Developer Tools", count: 4862, delta7d: 908, description: "APIs, CLI tools, SDKs, observability and infrastructure products built for software engineers and technical teams." },
  { slug: "utilities", name: "Web Utilities", count: 963, delta7d: 233, description: "Focused online tools, converters, calculators and productivity micro-apps shipping on fresh domains." },
  { slug: "ecommerce", name: "Ecommerce & DTC", count: 19009, delta7d: 8116, description: "Direct-to-consumer brands, specialty shops and online storefronts that recently launched on new domains." },
  { slug: "fintech", name: "Fintech & Crypto", count: 6907, delta7d: 1955, description: "Financial software, investment trackers, billing tools and crypto applications launching on new domains." },
  { slug: "education", name: "Education & Courses", count: 6981, delta7d: 1470, description: "Online learning platforms, cohort courses, exam prep tools and interactive study apps." },
  { slug: "directories", name: "Directories & Communities", count: 687, delta7d: 164, description: "Curated directories, niche marketplaces, job boards and topic communities launching across the web." },
  { slug: "agencies", name: "Agencies & Services", count: 14527, delta7d: 3463, description: "Design studios, development agencies, consultancies and productized service businesses." },
  { slug: "gaming", name: "Gaming & Entertainment", count: 4998, delta7d: 1428, description: "Browser games, indie game launches, companion apps and interactive entertainment sites." },
  { slug: "lifestyle", name: "Health & Lifestyle", count: 9956, delta7d: 2517, description: "Health trackers, fitness programs, mindfulness apps and everyday lifestyle products." },
  { slug: "media", name: "Media & Newsletters", count: 2469, delta7d: 700, description: "Independent publications, niche news portals, podcasts and curated industry newsletters." },
];

export const collections = [
  { slug: "b2b", name: "B2B Products", count: 42232, delta7d: 8310, badge: "Audience", description: "High-signal B2B software and business tools across all categories (quality score 2.0+), updated daily." },
  { slug: "creator-tools", name: "Creator Tools", count: 11774, delta7d: 2052, badge: "Audience", description: "Products built for content creators, solopreneurs and prosumers (quality score 2.0+), newest launches first." },
  { slug: "one-time-payment", name: "One-Time Payment", count: 310, delta7d: 99, badge: "Pricing model", description: "Apps, boilerplates, templates and software you can buy once with no recurring subscription (quality score 2.0+)." },
  { slug: "usage-credits", name: "Pay-As-You-Go & Credits", count: 3, delta7d: 1, badge: "Pricing model", description: "Products monetizing via usage credits or pay-as-you-go tiers instead of flat monthly seats (quality score 2.0+)." },
];

export const topNiches: NicheInfo[] = [
  { keyword: "ai", count: 20529, rank: 1 },
  { keyword: "video", count: 5449, rank: 2 },
  { keyword: "software", count: 5066, rank: 3 },
  { keyword: "app", count: 4666, rank: 4 },
  { keyword: "studio", count: 3957, rank: 5 },
  { keyword: "agent", count: 3132, rank: 6 },
  { keyword: "generator", count: 2929, rank: 7 },
  { keyword: "photo", count: 2830, rank: 8 },
  { keyword: "digital", count: 2754, rank: 9 },
  { keyword: "management", count: 2585, rank: 10 },
  { keyword: "design", count: 2420, rank: 11 },
  { keyword: "mac", count: 1832, rank: 12 },
  { keyword: "marketing", count: 1723, rank: 13 },
  { keyword: "agency", count: 1665, rank: 14 },
  { keyword: "shop", count: 1613, rank: 15 },
  { keyword: "store", count: 1568, rank: 16 },
  { keyword: "api", count: 1556, rank: 17 },
  { keyword: "google", count: 1433, rank: 18 },
  { keyword: "calculator", count: 1408, rank: 19 },
  { keyword: "job", count: 1405, rank: 20 },
  { keyword: "game", count: 1347, rank: 21 },
  { keyword: "code", count: 1332, rank: 22 },
  { keyword: "image", count: 1314, rank: 23 },
  { keyword: "automation", count: 1304, rank: 24 },
  { keyword: "whatsapp", count: 1281, rank: 25 },
  { keyword: "seo", count: 1219, rank: 26 },
  { keyword: "sale", count: 1209, rank: 27 },
  { keyword: "support", count: 1199, rank: 28 },
  { keyword: "brand", count: 1188, rank: 29 },
  { keyword: "media", count: 1183, rank: 30 },
  { keyword: "cost", count: 1169, rank: 31 },
  { keyword: "data", count: 1165, rank: 32 },
  { keyword: "lead", count: 1157, rank: 33 },
  { keyword: "pdf", count: 1144, rank: 34 },
  { keyword: "iphone", count: 1114, rank: 35 },
  { keyword: "ads", count: 1107, rank: 36 },
  { keyword: "email", count: 1081, rank: 37 },
  { keyword: "car", count: 1048, rank: 38 },
  { keyword: "card", count: 1041, rank: 39 },
  { keyword: "window", count: 1040, rank: 40 },
  { keyword: "cloud", count: 1038, rank: 41 },
  { keyword: "social", count: 1035, rank: 42 },
  { keyword: "crm", count: 1026, rank: 43 },
  { keyword: "customer", count: 1025, rank: 44 },
  { keyword: "maker", count: 1022, rank: 45 },
  { keyword: "intelligence", count: 996, rank: 46 },
  { keyword: "phone", count: 988, rank: 47 },
  { keyword: "tracker", count: 973, rank: 48 },
  { keyword: "text", count: 966, rank: 49 },
  { keyword: "voice", count: 954, rank: 50 },
];

export const weeklyReports: WeeklyReport[] = [
  { id: "2026-W50", dateRange: "2026-12-07 – 2026-12-13", count: 28810 },
  { id: "2026-W49", dateRange: "2026-11-30 – 2026-12-06", count: 40542 },
  { id: "2026-W48", dateRange: "2026-11-23 – 2026-11-29", count: 10312 },
  { id: "2026-W47", dateRange: "2026-11-16 – 2026-11-22", count: 10558 },
  { id: "2026-W46", dateRange: "2026-11-09 – 2026-11-15", count: 10460 },
  { id: "2026-W45", dateRange: "2026-11-02 – 2026-11-08", count: 11015 },
  { id: "2026-W44", dateRange: "2026-10-26 – 2026-11-01", count: 13844 },
  { id: "2026-W43", dateRange: "2026-10-19 – 2026-10-25", count: 17944 },
  { id: "2026-W42", dateRange: "2026-10-12 – 2026-10-18", count: 7843 },
  { id: "2026-W41", dateRange: "2026-10-05 – 2026-10-11", count: 16949 },
  { id: "2026-W40", dateRange: "2026-09-28 – 2026-10-04", count: 8737 },
  { id: "2026-W39", dateRange: "2026-09-21 – 2026-09-27", count: 3108 },
];

export const weeklyDetail: WeeklyDetail = {
  id: "2026-W50",
  dateRange: "2026-12-07 – 2026-12-13",
  totalSites: 28810,
  changePercent: -29,
  topTlds: [
    { name: ".com", count: 19143 },
    { name: ".app", count: 1422 },
    { name: ".shop", count: 805 },
    { name: ".org", count: 574 },
    { name: ".net", count: 528 },
  ],
  byCategory: [
    { name: "SaaS", count: 6211 },
    { name: "Ecommerce", count: 5166 },
    { name: "Other", count: 3916 },
    { name: "Agency", count: 2467 },
    { name: "AI Tool", count: 2310 },
    { name: "Local Biz", count: 2119 },
    { name: "Lifestyle", count: 1689 },
    { name: "Fintech", count: 1258 },
    { name: "Education", count: 1019 },
    { name: "Gaming", count: 949 },
    { name: "DevTool", count: 632 },
    { name: "Media", count: 478 },
    { name: "Blog", count: 317 },
    { name: "Utility", count: 173 },
    { name: "Community", count: 106 },
  ],
  topNiches: [
    { keyword: "ai", count: 2621 },
    { keyword: "studio", count: 767 },
    { keyword: "software", count: 653 },
    { keyword: "video", count: 615 },
    { keyword: "app", count: 594 },
    { keyword: "digital", count: 437 },
    { keyword: "game", count: 402 },
    { keyword: "calculator", count: 394 },
    { keyword: "store", count: 385 },
    { keyword: "shop", count: 383 },
    { keyword: "agent", count: 376 },
    { keyword: "design", count: 374 },
    { keyword: "generator", count: 338 },
    { keyword: "management", count: 337 },
    { keyword: "photo", count: 286 },
    { keyword: "cost", count: 274 },
    { keyword: "marketing", count: 264 },
    { keyword: "car", count: 256 },
  ],
  topPhrases: [
    { phrase: "ai video", count: 193 },
    { phrase: "video generator", count: 133 },
    { phrase: "ai agents", count: 107 },
    { phrase: "management software", count: 85 },
    { phrase: "social media", count: 75 },
    { phrase: "ai image", count: 66 },
    { phrase: "nano banana", count: 60 },
    { phrase: "ai agent", count: 53 },
    { phrase: "image generator", count: 46 },
    { phrase: "digital marketing", count: 45 },
    { phrase: "ai receptionist", count: 44 },
    { phrase: "ai automation", count: 42 },
  ],
  standouts: [],
};

export const risingNiches = [
  { keyword: "happywan", change: "+680%" },
  { keyword: "banana", change: "+1405%" },
  { keyword: "nano", change: "+1405%" },
  { keyword: "wan", change: "+742%" },
  { keyword: "45s", change: "+692%" },
  { keyword: "spec", change: "+223%" },
  { keyword: "loan", change: "+218%" },
  { keyword: "happy", change: "+237%" },
];

export const categoryLabels: Record<string, string> = {
  ai_tool: "AI Tool",
  saas: "SaaS",
  devtool: "DevTool",
  utility_tool: "Utility",
  ecommerce: "Ecommerce",
  agency_service: "Agency",
  finance_crypto: "Fintech",
  education: "Education",
  community_directory: "Community",
  media_news: "Media",
  blog_portfolio: "Blog",
  gaming_entertainment: "Gaming",
  health_lifestyle: "Lifestyle",
  local_business: "Local Biz",
  other: "Other",
};

export const audienceLabels: Record<string, string> = {
  b2b: "B2B",
  developer: "Developer",
  creator_prosumer: "Creator",
  b2c: "B2C",
};

export const monetizationLabels: Record<string, string> = {
  subscription_saas: "SaaS Sub",
  usage_credits: "Credits",
  one_time_digital: "One-time",
  ecommerce_goods: "Goods",
  service_leadgen: "Lead Gen",
  free_ad_none: "Free",
};

export const locales = ["en", "zh", "zh-Hant", "ja", "ko", "es", "fr", "de"] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  en: "English",
  zh: "简体中文",
  "zh-Hant": "繁體中文",
  ja: "日本語",
  ko: "한국어",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
};

export const defaultLocale: Locale = "en";
