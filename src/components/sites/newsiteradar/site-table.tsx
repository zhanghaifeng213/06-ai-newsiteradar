"use client";

import { useState } from "react";
import { ExternalLink, X } from "lucide-react";
import type { SiteListing } from "@/data/site-data";
import { MiniPill } from "./mini-pill";
import {
  categoryLabels,
  audienceLabels,
  monetizationLabels,
} from "@/data/site-data";

function qualityVariant(score: number): "q-high" | "q-mid" | "q-low" {
  if (score >= 2.5) return "q-high";
  if (score >= 1.5) return "q-mid";
  return "q-low";
}

function qualityLabel(score: number): string {
  if (score >= 2.5) return `Q ${score.toFixed(1)}`;
  if (score >= 1.5) return `Q ${score.toFixed(1)}`;
  return `Q ${score.toFixed(1)}`;
}

function SiteModal({ site, onClose }: { site: SiteListing; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="site-modal max-h-[90vh] w-full overflow-y-auto rounded-xl border bg-white p-5 shadow-xl"
        style={{ maxWidth: 448, borderColor: "var(--line)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sd-head mb-3 flex items-start justify-between gap-3">
          <h3 className="sd-domain m-0 break-all font-mono text-lg font-semibold leading-tight" style={{ fontFamily: "var(--font-mono)" }}>
            {site.domain}
          </h3>
          <button onClick={onClose} className="rounded p-1 hover:bg-gray-100" aria-label="Close">
            <X className="h-4 w-4" style={{ color: "var(--muted)" }} />
          </button>
        </div>

        {site.og_image && (
          <div className="sd-og-wrap mb-3 overflow-hidden rounded-lg border" style={{ borderColor: "var(--line)", background: "#f4f6f8" }}>
            <img
              src={site.og_image}
              alt=""
              className="sd-og block max-h-[200px] w-full object-cover"
            />
          </div>
        )}

        <h4 className="sd-title mb-1.5 text-base font-semibold leading-snug" style={{ fontFamily: "var(--font-display)" }}>
          {site.title}
        </h4>
        <p className="sd-desc mb-3 text-sm" style={{ color: "var(--ink-2)" }}>
          {site.description}
        </p>

        <div className="sd-badges mb-3.5 flex flex-wrap gap-1.5">
          {site.category && (
            <MiniPill variant="cat">{categoryLabels[site.category] ?? site.category}</MiniPill>
          )}
          <MiniPill variant={qualityVariant(site.quality_score)}>
            {qualityLabel(site.quality_score)}
          </MiniPill>
          {site.audience && (
            <MiniPill variant="aud">{audienceLabels[site.audience] ?? site.audience}</MiniPill>
          )}
          {site.monetization && (
            <MiniPill variant="mon">{monetizationLabels[site.monetization] ?? site.monetization}</MiniPill>
          )}
          {site.payments?.map((p) => (
            <MiniPill key={p} variant="pay">{p}</MiniPill>
          ))}
          <MiniPill>{site.site_lang.toUpperCase()}</MiniPill>
        </div>

        <div className="sd-actions mb-3.5 flex flex-wrap gap-2">
          <a
            href={site.final_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-gray-50"
            style={{ borderColor: "var(--line-strong)", color: "var(--signal)" }}
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Website
          </a>
          {site.has_pricing && site.pricing_url && (
            <a
              href={site.pricing_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-gray-50"
              style={{ borderColor: "var(--line-strong)", color: "var(--signal)" }}
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Pricing page
            </a>
          )}
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-[13px]" style={{ color: "var(--ink-2)" }}>
          <span style={{ color: "var(--muted)" }}>Registered</span>
          <span>{site.list_date}</span>
          <span style={{ color: "var(--muted)" }}>Found</span>
          <span>{site.list_date}</span>
          <span style={{ color: "var(--muted)" }}>Language</span>
          <span>{site.site_lang.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}

function SiteRow({ site, onClick }: { site: SiteListing; onClick: () => void }) {
  return (
    <tr
      className="site-row cursor-pointer border-b transition-colors hover:bg-gray-50/50"
      style={{ borderColor: "var(--line)" }}
      onClick={onClick}
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") onClick(); }}
    >
      <td className="py-3 pr-3 align-top">
        <div className="flex items-center gap-[7px]">
          {site.favicon && (
            <img
              src={site.favicon}
              alt=""
              className="h-[15px] w-[15px] flex-none rounded-[3px] object-contain"
            />
          )}
          <span className="text-[13px] font-semibold" style={{ color: "var(--signal)" }}>
            {site.domain}
          </span>
        </div>
        <div className="mt-1 flex flex-wrap gap-1">
          {site.category && (
            <MiniPill variant="cat">{categoryLabels[site.category] ?? site.category}</MiniPill>
          )}
          <MiniPill variant={qualityVariant(site.quality_score)}>
            {qualityLabel(site.quality_score)}
          </MiniPill>
          {site.audience && (
            <MiniPill variant="aud">{audienceLabels[site.audience] ?? site.audience}</MiniPill>
          )}
          {site.monetization && (
            <MiniPill variant="mon">{monetizationLabels[site.monetization] ?? site.monetization}</MiniPill>
          )}
          {site.payments?.map((p) => (
            <MiniPill key={p} variant="pay">{p}</MiniPill>
          ))}
          <MiniPill>{site.site_lang.toUpperCase()}</MiniPill>
        </div>
      </td>
      <td className="py-3 pr-3 align-top" style={{ maxWidth: 460 }}>
        <div className="truncate text-[13px] font-medium" style={{ color: "var(--ink)", maxWidth: 460 }}>
          {site.title}
        </div>
        <p className="mt-0.5 text-xs" style={{ color: "var(--muted)" }}>
          {site.description}
        </p>
      </td>
      <td className="py-3 pr-3 align-top">
        <div className="flex flex-col gap-1">
          <a
            href={site.final_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition-colors hover:bg-gray-50"
            style={{ borderColor: "var(--line-strong)", color: "var(--signal)" }}
            onClick={(e) => e.stopPropagation()}
          >
            Website
          </a>
          {site.has_pricing && site.pricing_url && (
            <a
              href={site.pricing_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium transition-colors hover:bg-gray-50"
              style={{ borderColor: "var(--line-strong)", color: "var(--signal)" }}
              onClick={(e) => e.stopPropagation()}
            >
              Pricing
            </a>
          )}
        </div>
      </td>
      <td className="py-3 pr-3 align-top whitespace-nowrap text-[12px]" style={{ color: "var(--ink-2)" }}>
        {site.list_date}
      </td>
      <td className="py-3 align-top whitespace-nowrap text-[12px]" style={{ color: "var(--ink-2)" }}>
        {site.list_date}
      </td>
    </tr>
  );
}

export function SiteTable({ sites }: { sites: SiteListing[] }) {
  const [selectedSite, setSelectedSite] = useState<SiteListing | null>(null);

  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b" style={{ borderColor: "var(--line)" }}>
              <th className="py-2 pr-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Domain</th>
              <th className="py-2 pr-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Title</th>
              <th className="py-2 pr-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Links</th>
              <th className="py-2 pr-3 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Registered</th>
              <th className="py-2 text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--muted)" }}>Found</th>
            </tr>
          </thead>
          <tbody>
            {sites.map((site) => (
              <SiteRow
                key={site.domain}
                site={site}
                onClick={() => setSelectedSite(site)}
              />
            ))}
          </tbody>
        </table>
      </div>
      {selectedSite && (
        <SiteModal site={selectedSite} onClose={() => setSelectedSite(null)} />
      )}
    </>
  );
}
