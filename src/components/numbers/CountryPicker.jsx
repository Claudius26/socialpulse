import { useMemo, useState } from "react";
import { Search, Check, ChevronDown, ChevronUp } from "lucide-react";
import { flagSrc, POPULAR_COUNTRIES } from "./catalog";

function Flag({ code, className = "h-5 w-7" }) {
  const [broken, setBroken] = useState(false);
  if (broken) {
    return (
      <span className={`${className} inline-flex items-center justify-center rounded-sm bg-slate-200 dark:bg-slate-700 text-[9px] font-bold text-slate-600 dark:text-slate-300`}>
        {code}
      </span>
    );
  }
  return (
    <img
      src={flagSrc(code)}
      alt=""
      loading="lazy"
      onError={() => setBroken(true)}
      className={`${className} rounded-sm object-cover shadow-sm ring-1 ring-black/5 shrink-0`}
    />
  );
}

export { Flag };

/** Country picker: popular countries as flag tiles, plus a searchable list of
 *  every country that is switched on. */
export default function CountryPicker({ countries, value, onChange, allowed }) {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const available = useMemo(
    () => countries.filter((c) => !allowed || allowed.has(c.code)),
    [countries, allowed]
  );
  const popular = useMemo(
    () => POPULAR_COUNTRIES.map((code) => available.find((c) => c.code === code)).filter(Boolean),
    [available]
  );
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return available;
    return available.filter((c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase() === q);
  }, [available, query]);

  const listOpen = showAll || query.trim().length > 0;

  const tile = (c) => {
    const active = value === c.code;
    return (
      <button
        key={c.code}
        type="button"
        onClick={() => onChange(c.code)}
        className={`relative flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left transition ${
          active
            ? "border-brand-500 bg-brand-50 ring-2 ring-brand-500/25 dark:bg-brand-950/30"
            : "border-slate-200 bg-white hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-700"
        }`}
      >
        <Flag code={c.code} />
        <span className="min-w-0 truncate text-sm font-medium text-slate-800 dark:text-slate-100">{c.name}</span>
        {active && <Check className="ml-auto h-4 w-4 shrink-0 text-brand-600 dark:text-brand-400" />}
      </button>
    );
  };

  return (
    <div>
      <div className="input flex items-center gap-2 px-3 py-2">
        <Search className="h-4 w-4 shrink-0 text-slate-400" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${available.length} countries…`}
          className="w-full bg-transparent text-slate-900 outline-none placeholder-slate-400 dark:text-slate-100 dark:placeholder-slate-500"
        />
      </div>

      {!query.trim() && popular.length > 0 && (
        <>
          <p className="mt-4 mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Popular
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{popular.map(tile)}</div>
        </>
      )}

      {listOpen && (
        <div className="mt-3 max-h-72 overflow-y-auto rounded-xl border border-slate-200 p-2 dark:border-slate-800">
          {results.length === 0 ? (
            <p className="p-3 text-sm text-slate-500">No country matches “{query}”.</p>
          ) : (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">{results.map(tile)}</div>
          )}
        </div>
      )}

      {!query.trim() && (
        <button
          type="button"
          onClick={() => setShowAll((s) => !s)}
          className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300"
        >
          {showAll ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          {showAll ? "Hide the full list" : `See all ${available.length} countries`}
        </button>
      )}
    </div>
  );
}
