import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Clock, QrCode, Wifi } from "lucide-react";
import { getUserAccess } from "../../features/auth/token";
import COUNTRIES from "../../data/countries";
import { Flag } from "../numbers/CountryPicker";

const BASE = import.meta.env.VITE_BACKEND_BASE;
const SYMBOLS = { NGN: "₦", GHS: "₵", KES: "KSh", ZAR: "R", XOF: "CFA", XAF: "FCFA", UGX: "USh", USD: "$" };
const money = (n, cur) => `${SYMBOLS[cur] || `${cur} `}${Math.round(Number(n || 0)).toLocaleString()}`;
const dataLabel = (mb) => (!mb || mb <= 0 ? "Unlimited" : mb >= 1024 ? `${+(mb / 1024).toFixed(1)} GB` : `${mb} MB`);
const nameOf = (code) => COUNTRIES.find((c) => c.code === code)?.name || code;
const FALLBACK = ["US", "GB", "AE", "TR", "FR", "CA"];

/** Drawn eSIM: a SIM-card outline with a gold chip — what you're buying,
 *  except it lives inside the phone (installed from a QR code). */
function EsimCard() {
  return (
    <svg viewBox="0 0 120 150" className="h-28 w-auto drop-shadow-sm sm:h-32" aria-hidden="true">
      <path d="M14 4h68l34 34v98a10 10 0 0 1-10 10H14A10 10 0 0 1 4 136V14A10 10 0 0 1 14 4z" fill="#2b2620" />
      <path d="M14 4h68l34 34v98a10 10 0 0 1-10 10H14A10 10 0 0 1 4 136V14A10 10 0 0 1 14 4z" fill="none" stroke="#a87a3f" strokeWidth="2" />
      <rect x="26" y="46" width="52" height="42" rx="7" fill="#c89b5c" />
      <path d="M26 60h52M26 74h52M52 46v42M39 60v14M65 60v14" stroke="#8a6230" strokeWidth="2" />
      <text x="60" y="122" textAnchor="middle" fill="#f3e9da" fontSize="17" fontWeight="700" fontFamily="inherit">eSIM</text>
    </svg>
  );
}

/** Home-page eSIM section: what an eSIM is, popular destinations with real
 *  "from" prices, and a tap to see that country's plans on /esim. */
export default function EsimShowcase() {
  const [data, setData] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch(`${BASE}/api/esim/featured/`, { headers: { Authorization: `Bearer ${getUserAccess()}` } })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => alive && setData(d || { items: [] }))
      .catch(() => alive && setData({ items: [] }));
    return () => {
      alive = false;
    };
  }, []);

  const items = data?.items || [];
  const currency = data?.currency || "NGN";

  return (
    <section className="mb-10">
      <div className="mb-3 flex items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Travel data</p>
          <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white sm:text-xl">eSIM for 190+ countries</h2>
        </div>
        <Link to="/esim" className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-brand-700 hover:underline dark:text-brand-400">
          All plans <ArrowRight size={12} />
        </Link>
      </div>

      <div className="card overflow-hidden p-0">
        {/* What it is */}
        <div className="flex items-center gap-4 border-b border-slate-100 bg-brand-50/60 p-4 dark:border-slate-800 dark:bg-brand-950/30 sm:gap-6 sm:p-5">
          <EsimCard />
          <div className="min-w-0">
            <p className="font-bold text-slate-900 dark:text-white">Get online abroad — no physical SIM</p>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
              <li className="flex items-center gap-2"><QrCode size={14} className="shrink-0 text-brand-600 dark:text-brand-400" /> Buy, then scan the QR code to install</li>
              <li className="flex items-center gap-2"><Wifi size={14} className="shrink-0 text-brand-600 dark:text-brand-400" /> Mobile data in minutes, keep your own number</li>
              <li className="flex items-center gap-2"><Clock size={14} className="shrink-0 text-brand-600 dark:text-brand-400" /> Plans from 1 day to 30 days</li>
            </ul>
          </div>
        </div>

        {/* Destinations */}
        <div className="-mx-px flex snap-x gap-3 overflow-x-auto p-4 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4">
          {!data
            ? [0, 1, 2, 3].map((i) => (
                <div key={i} className="h-36 w-56 shrink-0 animate-pulse rounded-xl bg-slate-100 dark:bg-slate-800 sm:w-auto" />
              ))
            : (items.length ? items : FALLBACK.map((country) => ({ country, plans: [] }))).slice(0, 8).map((it) => (
                <Link
                  key={it.country}
                  to={`/esim?country=${it.country}`}
                  className="group flex w-56 shrink-0 snap-start flex-col rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-brand-400 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-600 sm:w-auto"
                >
                  <div className="flex items-center gap-2.5">
                    <Flag code={it.country} className="h-6 w-9" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{nameOf(it.country)}</p>
                      {it.from_price != null && (
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          from <span className="font-bold text-brand-700 dark:text-brand-300">{money(it.from_price, currency)}</span>
                        </p>
                      )}
                    </div>
                  </div>
                  {it.plans.length > 0 && (
                    <ul className="mt-3 space-y-1">
                      {it.plans.map((p, i) => (
                        <li key={i} className="flex items-center justify-between rounded-md bg-slate-50 px-2 py-1 text-[11px] dark:bg-slate-800/60">
                          <span className="text-slate-600 dark:text-slate-300">
                            {dataLabel(p.data_mb)} · {p.duration_days} {p.duration_days === 1 ? "day" : "days"}
                          </span>
                          <span className="font-semibold tabular-nums text-slate-900 dark:text-white">{money(p.price, currency)}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-brand-700 group-hover:underline dark:text-brand-400">
                    See plans <ArrowRight size={12} />
                  </span>
                </Link>
              ))}
        </div>
      </div>
    </section>
  );
}
