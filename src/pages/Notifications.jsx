import { Link } from "react-router";
import { Bell, CheckCheck, Lock } from "lucide-react";
import { useNotifications } from "../components/app/notificationsContext";
import { kindOf, isExternal } from "../components/app/notificationKinds";

const when = (iso) =>
  new Date(iso).toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" });

export default function Notifications() {
  const { data, markRead, markAllRead } = useNotifications();

  return (
    <div className="p-4 md:p-6">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between gap-3 mb-5">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Notifications</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">Updates, new services and offers from SocialPulse.</p>
          </div>
          {data?.unread > 0 && (
            <button type="button" onClick={markAllRead}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
              <CheckCheck size={16} /> Mark all read
            </button>
          )}
        </div>

        {!data ? (
          <div className="space-y-3">
            {[0, 1, 2].map((i) => <div key={i} className="h-24 rounded-xl bg-slate-200/70 dark:bg-slate-800/70 animate-pulse" />)}
          </div>
        ) : !data.eligible ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center">
            <span className="mx-auto grid place-items-center w-12 h-12 rounded-lg bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300">
              <Lock size={22} />
            </span>
            <h2 className="mt-3 font-semibold text-slate-900 dark:text-white">Notifications unlock soon</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Use any of our services {data.required} times to start receiving updates and offers.
            </p>
            <div className="mt-4 max-w-xs mx-auto">
              <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div className="h-full rounded-full bg-brand-600"
                  style={{ width: `${(data.uses / data.required) * 100}%` }} />
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">{data.uses} of {data.required}</p>
            </div>
          </div>
        ) : data.items.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 text-center">
            <Bell size={28} className="mx-auto text-slate-400" />
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">No notifications yet.</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {data.items.map((n) => {
              const kind = kindOf(n.kind);
              const Icon = kind.icon;
              const ctaCls = "inline-flex items-center rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold px-3 py-1.5";
              return (
                <li key={n.id} onClick={() => markRead(n.id)}
                  className={`rounded-xl border p-4 flex gap-3 transition ${
                    n.read
                      ? "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      : "border-brand-200 dark:border-brand-900/60 bg-brand-50/60 dark:bg-brand-950/30"
                  }`}>
                  <span className={`grid place-items-center w-10 h-10 shrink-0 rounded-lg ${kind.tone}`}>
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{kind.label}</span>
                      {!n.read && <span className="w-2 h-2 rounded-full bg-brand-600" aria-label="Unread" />}
                      <span className="ml-auto text-[11px] text-slate-500 dark:text-slate-400">{when(n.created_at)}</span>
                    </div>
                    <p className="font-semibold text-slate-900 dark:text-white">{n.title}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-line break-words">{n.body}</p>
                    {n.cta_url && n.cta_label && (
                      <div className="mt-2">
                        {isExternal(n.cta_url) ? (
                          <a href={n.cta_url} target="_blank" rel="noopener noreferrer" className={ctaCls}>{n.cta_label}</a>
                        ) : (
                          <Link to={n.cta_url} className={ctaCls}>{n.cta_label}</Link>
                        )}
                      </div>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
