import { useNavigate } from "react-router";
import { Rocket, Wallet, ArrowRight } from "lucide-react";
import COUNTRIES from "../../data/countries";
import PLATFORMS from "../../data/platforms";
import { Flag } from "../numbers/CountryPicker";
import { PlatformIcon } from "../numbers/PlatformPicker";

const fmtDate = (iso) => {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
    });
  } catch {
    return "";
  }
};

const STATUS = {
  active: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
  completed: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
  paid: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
  success: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400",
  pending: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
  processing: "bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
  failed: "bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-400",
};
const statusClass = (s) =>
  STATUS[String(s || "").toLowerCase()] || "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300";

const findCountry = (v) => {
  const s = String(v || "").trim().toLowerCase();
  if (!s) return null;
  if (s === "usa") return COUNTRIES.find((c) => c.code === "US");
  return COUNTRIES.find((c) => c.code.toLowerCase() === s || c.name.toLowerCase() === s) || null;
};

/** Everything recent (numbers, boosts, wallet top-ups) as small cards,
 *  newest first. Swipe sideways on phones; a grid on bigger screens. */
export default function RecentHistory({ recent, money }) {
  const navigate = useNavigate();
  const items = [
    ...(recent.numbers || []).map((n) => ({ kind: "number", at: n.created_at, data: n })),
    ...(recent.boosts || []).map((b) => ({ kind: "boost", at: b.created_at, data: b })),
    ...(recent.transactions || []).map((t) => ({ kind: "topup", at: t.created_at, data: t })),
  ]
    .sort((a, b) => String(b.at || "").localeCompare(String(a.at || "")))
    .slice(0, 8);

  return (
    <section className="mt-10">
      <div className="mb-3 flex items-end justify-between">
        <div>
          <p className="eyebrow">Latest</p>
          <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white sm:text-xl">Recent history</h2>
        </div>
        <button
          type="button"
          onClick={() => navigate("/number_history")}
          className="inline-flex items-center gap-1 text-xs font-medium text-brand-700 hover:underline dark:text-brand-400"
        >
          View all <ArrowRight size={12} />
        </button>
      </div>

      {items.length === 0 ? (
        <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
          Nothing yet. Your numbers, boosts and top-ups will show here.
        </div>
      ) : (
        <div className="-mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {items.map((it, i) => (
            <HistoryCard key={`${it.kind}-${it.data.id ?? i}`} item={it} money={money} onOpen={navigate} />
          ))}
        </div>
      )}
    </section>
  );
}

function HistoryCard({ item, money, onOpen }) {
  const d = item.data;
  let icon, title, sub, to;
  if (item.kind === "number") {
    const id = String(d.service || "").toLowerCase();
    const platform = PLATFORMS.find((p) => p.id === id) || { id, name: d.service || "Number" };
    const country = findCountry(d.country);
    icon = <PlatformIcon platform={platform} size="h-9 w-9 text-xs" />;
    title = d.phone_number || platform.name;
    sub = (
      <span className="inline-flex min-w-0 items-center gap-1.5">
        {country && <Flag code={country.code} className="h-3 w-[18px]" />}
        <span className="truncate">{platform.name}{country ? ` · ${country.name}` : d.country ? ` · ${d.country}` : ""}</span>
      </span>
    );
    to = "/number_history";
  } else if (item.kind === "boost") {
    icon = (
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-brand-50 dark:bg-brand-950">
        <Rocket size={17} className="text-brand-700 dark:text-brand-300" />
      </span>
    );
    title = <span className="capitalize">{d.platform || d.service || "Boost"}</span>;
    sub = `${d.quantity ? `${Number(d.quantity).toLocaleString()} · ` : ""}${money(d.amount)}`;
    to = "/boost_history";
  } else {
    icon = (
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-50 dark:bg-emerald-950">
        <Wallet size={17} className="text-emerald-700 dark:text-emerald-400" />
      </span>
    );
    title = money(d.amount, d.currency);
    sub = "Wallet top-up";
    to = "/transactions";
  }

  return (
    <button
      type="button"
      onClick={() => onOpen(to)}
      className="card card-hover w-[15.5rem] shrink-0 snap-start p-3 text-left sm:w-auto"
    >
      <div className="flex items-center gap-2.5">
        {icon}
        <div className="min-w-0 flex-1">
          <p className={`truncate text-sm font-semibold text-slate-900 dark:text-white ${item.kind === "number" ? "font-mono" : ""}`}>
            {title}
          </p>
          <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">{sub}</p>
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${statusClass(d.status)}`}>
          {d.status || "—"}
        </span>
        <span className="text-[10px] text-slate-500 dark:text-slate-400">{fmtDate(d.created_at)}</span>
      </div>
    </button>
  );
}
