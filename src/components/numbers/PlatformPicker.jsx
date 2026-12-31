import { useMemo, useState } from "react";
import { Search, Check } from "lucide-react";
import { POPULAR_PLATFORMS, platformInitials, platformTile } from "./catalog";
import { brandFavicon, brandIcon, isLightColour } from "./logos";

/** App tile with the brand's real logo. Brands without a bundled logo use the
 *  site's favicon; if that fails too, a coloured letter tile. */
export function PlatformIcon({ platform, size = "h-9 w-9 text-xs" }) {
  const [broken, setBroken] = useState(false);
  const id = platform?.id;
  const icon = brandIcon(id);
  const favicon = brandFavicon(id);
  const base = `${size} inline-flex shrink-0 items-center justify-center rounded-lg`;

  if (icon) {
    const light = isLightColour(icon.hex);
    return (
      <span className={base} style={{ backgroundColor: icon.hex }} aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-[58%] w-[58%]" fill={light ? "#111111" : "#ffffff"}>
          <path d={icon.path} />
        </svg>
      </span>
    );
  }
  if (favicon && !broken) {
    return (
      <span className={`${base} border border-slate-200 bg-white dark:border-slate-700`} aria-hidden="true">
        <img
          src={favicon}
          alt=""
          loading="lazy"
          className="h-[62%] w-[62%] object-contain"
          onError={() => setBroken(true)}
        />
      </span>
    );
  }
  return (
    <span
      className={`${base} font-bold text-white`}
      style={{ backgroundColor: platformTile(id) }}
      aria-hidden="true"
    >
      {platformInitials(platform?.name)}
    </span>
  );
}

/** App/website picker: category pills, search, and tiles for every platform
 *  that is switched on. Popular ones (ChatGPT, WhatsApp, ...) come first. */
export default function PlatformPicker({ platforms, value, onChange, allowed }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Popular");

  const available = useMemo(() => {
    const seen = new Set();
    return platforms.filter((p) => {
      if (seen.has(p.id)) return false;
      seen.add(p.id);
      return !allowed || allowed.has(p.id);
    });
  }, [platforms, allowed]);

  const categories = useMemo(() => {
    const groups = [];
    for (const p of available) {
      const g = p.category.replace(/\s*\(.*\)$/, "");
      if (!groups.includes(g)) groups.push(g);
    }
    return ["Popular", "All", ...groups];
  }, [available]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q) return available.filter((p) => p.name.toLowerCase().includes(q) || p.id.includes(q));
    if (category === "All") return available;
    if (category === "Popular") {
      return POPULAR_PLATFORMS.map((id) => available.find((p) => p.id === id)).filter(Boolean);
    }
    return available.filter((p) => p.category.replace(/\s*\(.*\)$/, "") === category);
  }, [available, category, query]);

  return (
    <div>
      <div className="input flex items-center gap-2 px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search apps — ChatGPT, WhatsApp, Telegram…"
          className="w-full bg-transparent text-slate-900 outline-none placeholder-slate-400 dark:text-slate-100 dark:placeholder-slate-500"
        />
      </div>

      {!query.trim() && (
        <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                category === c
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      <div className="mt-3 grid max-h-80 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-3">
        {shown.length === 0 && (
          <p className="col-span-full p-3 text-sm text-slate-500">No app matches “{query}”.</p>
        )}
        {shown.map((p) => {
          const active = value === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => onChange(p.id)}
              className={`flex items-center gap-2 rounded-xl border px-2.5 py-2.5 text-left transition ${
                active
                  ? "border-brand-500 bg-brand-50 ring-2 ring-brand-500/25 dark:bg-brand-950/30"
                  : "border-slate-200 bg-white hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-700"
              }`}
            >
              <PlatformIcon platform={p} />
              <span className="min-w-0 truncate text-sm font-medium text-slate-800 dark:text-slate-100">{p.name}</span>
              {active && <Check className="ml-auto h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
