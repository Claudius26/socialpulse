import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Flame, ArrowRight } from "lucide-react";
import COUNTRIES from "../../data/countries";
import PLATFORMS from "../../data/platforms";
import { Flag } from "../numbers/CountryPicker";
import { PlatformIcon } from "../numbers/PlatformPicker";
import { buyLink } from "../numbers/catalog";

const BASE = import.meta.env.VITE_BACKEND_BASE;

// Shown while sales are still being counted, so the section is never empty.
const STARTERS = [
  { country: "US", service: "whatsapp" }, { country: "US", service: "openai" },
  { country: "GB", service: "telegram" }, { country: "US", service: "gmail" },
];

/** "Selling fast": the country + app pairs bought most this week (from
 *  /api/virtualnumbers/trending/), each with a one-tap Buy link. */
export default function SellingFast({ allowed }) {
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch(`${BASE}/api/virtualnumbers/trending/`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => alive && setData(d))
      .catch(() => alive && setData({ items: [] }));
    return () => {
      alive = false;
    };
  }, []);

  if (!data) return null;
  const live = Array.isArray(data.items) ? data.items : [];
  const ok = (x) =>
    (!allowed.countries || allowed.countries.has(x.country)) &&
    (!allowed.platforms || allowed.platforms.has(x.service));
  const items = (live.length ? live : STARTERS).filter(ok).slice(0, 6);
  if (items.length === 0) return null;

  return (
    <section className="mb-10">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Recommended for you</p>
          <h2 className="mt-0.5 flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
            <Flame size={18} className="text-brand-600 dark:text-brand-400" /> Selling fast
          </h2>
        </div>
        <p className="text-right text-[11px] text-slate-500 dark:text-slate-400">
          {live.length ? `Most bought · last ${data.days || 7} days` : "Popular picks"}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((it, i) => {
          const platform = PLATFORMS.find((p) => p.id === it.service) || { id: it.service, name: it.service };
          const country = COUNTRIES.find((c) => c.code === it.country);
          return (
            <Link
              key={`${it.country}-${it.service}`}
              to={buyLink(it.country, it.service)}
              className="card card-hover group flex items-center gap-3 p-3.5"
            >
              <span className="relative shrink-0">
                <PlatformIcon platform={platform} size="h-11 w-11 text-sm" />
                {live.length > 0 && i < 3 && (
                  <span className="absolute -left-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-brand-700 px-1 text-[10px] font-bold text-white ring-2 ring-white dark:ring-slate-900">
                    {i + 1}
                  </span>
                )}
                <span className="absolute -bottom-1 -right-1 rounded-[3px] bg-white p-px shadow dark:bg-slate-900">
                  <Flag code={it.country} className="h-3 w-[18px]" />
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {platform.name.replace(/\s*\(.*\)$/, "")}
                </span>
                <span className="block truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {country?.name || it.country}
                  {it.sold ? ` · ${it.sold} sold` : ""}
                </span>
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-brand-600 px-2.5 py-1.5 text-xs font-semibold text-white transition group-hover:bg-brand-700">
                Buy <ArrowRight size={12} />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
