import { Link, useLocation } from "react-router";
import { X } from "lucide-react";
import { useNotifications } from "./notificationsContext";
import { kindOf, isExternal } from "./notificationKinds";

/** Shows the newest unread notification at the top of every logged-in page. */
export default function NotificationBanner() {
  const { data, markRead } = useNotifications();
  const { pathname } = useLocation();
  if (!data?.eligible || pathname === "/notifications") return null;

  const latest = data.items.find((i) => !i.read);
  if (!latest) return null;

  const kind = kindOf(latest.kind);
  const Icon = kind.icon;
  const more = data.unread - 1;
  const ctaCls = "inline-flex items-center rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold px-3 py-1.5";

  return (
    <div className="px-4 md:px-6 pt-4">
      <div className="relative max-w-7xl mx-auto rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-4 pr-11 flex gap-3">
        <span className={`grid place-items-center w-10 h-10 shrink-0 rounded-lg ${kind.tone}`}>
          <Icon size={20} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-700 dark:text-brand-400">{kind.label}</p>
          <p className="font-semibold text-slate-900 dark:text-white">{latest.title}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 whitespace-pre-line">{latest.body}</p>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            {latest.cta_url && latest.cta_label && (isExternal(latest.cta_url) ? (
              <a href={latest.cta_url} target="_blank" rel="noopener noreferrer" onClick={() => markRead(latest.id)} className={ctaCls}>
                {latest.cta_label}
              </a>
            ) : (
              <Link to={latest.cta_url} onClick={() => markRead(latest.id)} className={ctaCls}>
                {latest.cta_label}
              </Link>
            ))}
            <Link to="/notifications" className="text-xs font-semibold text-brand-700 dark:text-brand-400 hover:underline">
              {more > 0 ? `View all (${more} more)` : "View all notifications"}
            </Link>
          </div>
        </div>
        <button type="button" onClick={() => markRead(latest.id)} aria-label="Dismiss notification"
          className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-white">
          <X size={18} />
        </button>
      </div>
    </div>
  );
}
