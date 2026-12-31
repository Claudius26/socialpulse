import { useEffect, useState } from "react";

const BASE = import.meta.env.VITE_BACKEND_BASE;

/** Countries + platforms customers may pick right now (admin switches applied).
 *  `null` sets mean "not loaded / unknown": show everything. */
export function useNumberCatalog() {
  const [allowed, setAllowed] = useState({ countries: null, platforms: null });
  useEffect(() => {
    let alive = true;
    fetch(`${BASE}/api/virtualnumbers/catalog/`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!alive || !d) return;
        setAllowed({
          countries: Array.isArray(d.countries) ? new Set(d.countries) : null,
          platforms: Array.isArray(d.platforms) ? new Set(d.platforms) : null,
        });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return allowed;
}

/** Small flag image for an ISO-2 code (flag emoji don't render on Windows). */
export function flagSrc(code) {
  return `https://flagcdn.com/w40/${String(code || "").toLowerCase()}.png`;
}

export const POPULAR_COUNTRIES = ["US", "GB", "CA", "NG", "GH", "IN", "DE", "FR", "NL", "BR", "ID", "PH"];

export const POPULAR_PLATFORMS = [
  "whatsapp", "telegram", "openai", "facebook", "instagram", "tiktok",
  "gmail", "twitter", "snapchat", "discord", "signal", "paypal",
];

// Brand-ish colour per platform for the letter tile (falls back to neutral).
const TILE = {
  whatsapp: "#25D366", telegram: "#229ED9", openai: "#10A37F", facebook: "#1877F2",
  instagram: "#E1306C", tiktok: "#111111", gmail: "#EA4335", twitter: "#111111",
  snapchat: "#FFC800", discord: "#5865F2", signal: "#3A76F0", paypal: "#003087",
  linkedin: "#0A66C2", viber: "#7360F2", wechat: "#07C160", line: "#06C755",
  amazon: "#FF9900", netflix: "#E50914", spotify: "#1DB954", youtube: "#FF0000",
  uber: "#111111", binance: "#F0B90B", coinbase: "#0052FF", tinder: "#FE3C72",
  microsoft: "#00A4EF", outlook: "#0078D4", yahoo: "#6001D2", reddit: "#FF4500",
  steam: "#1B2838", github: "#24292F", twitch: "#9146FF", pinterest: "#E60023",
};

export function platformTile(id) {
  return TILE[id] || "#6B6259";
}

export function platformInitials(name) {
  const clean = String(name || "?").replace(/\(.*?\)/g, "").trim();
  const words = clean.split(/[\s/]+/).filter(Boolean);
  if (words.length >= 2 && words[0].length <= 3) return (words[0][0] + words[1][0]).toUpperCase();
  return clean.slice(0, 2).replace(/^./, (c) => c.toUpperCase());
}

/** Where to send a country/app tap: US goes to the USA page. */
export function buyLink(country, service) {
  if (country === "US") return service ? `/usa_numbers?service=${service}` : "/usa_numbers";
  const qs = new URLSearchParams();
  if (country) qs.set("country", country);
  if (service) qs.set("service", service);
  const s = qs.toString();
  return s ? `/virtual_numbers?${s}` : "/virtual_numbers";
}
