import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

const BASE = import.meta.env.VITE_BACKEND_BASE;

/** Servers that can sell this country + app right now (each server is one
 *  supplier; ones switched off by an admin are not returned). Keeps `value`
 *  valid: when the chosen server isn't offered, it switches to the default. */
export default function ServerPicker({ country, service, value, onChange }) {
  const [servers, setServers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const qs = new URLSearchParams();
    if (country) qs.set("country", country);
    if (service) qs.set("service", service);
    let alive = true;
    setLoading(true);
    fetch(`${BASE}/api/virtualnumbers/servers/?${qs}`)
      .then((r) => r.json())
      .then((d) => {
        if (!alive) return;
        const list = Array.isArray(d?.servers) ? d.servers : [];
        setServers(list);
        if (!list.some((s) => s.key === value)) onChange(d?.default || list[0]?.key || "");
      })
      .catch(() => alive && setServers([]))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country, service]);

  if (!loading && servers.length === 0) {
    return (
      <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
        No server has numbers for this choice right now. Try another country or app.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {servers.map((sv, i) => {
        const active = value === sv.key;
        return (
          <button
            key={sv.key}
            type="button"
            onClick={() => onChange(sv.key)}
            className={`rounded-xl border p-3 text-left transition ${
              active
                ? "border-brand-500 bg-brand-50 ring-2 ring-brand-500/25 dark:bg-brand-950/30"
                : "border-slate-200 bg-white hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-brand-700"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900 dark:text-white">{sv.name}</span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{sv.success_rate}%</span>
            </div>
            <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
              {i === 0 && <Zap className="h-3 w-3 text-brand-600 dark:text-brand-400" />}
              {sv.tagline}
            </p>
            {sv.whatsapp_success_rate !== sv.default_success_rate && (
              <p className="mt-1 text-[11px] font-medium text-amber-600 dark:text-amber-400">
                WhatsApp delivery ~{sv.whatsapp_success_rate}%
              </p>
            )}
          </button>
        );
      })}
    </div>
  );
}
