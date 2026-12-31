import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { X } from "lucide-react";
import { selectCurrentUser } from "../../features/auth/authSlice";

const BASE = import.meta.env.VITE_BACKEND_BASE;
const SEEN = "sp-greeting-seen:";

// Theme -> accent colour for the band, button and soft background.
const THEMES = {
  red: { band: "#C0392B", soft: "rgba(192,57,43,0.10)" },
  green: { band: "#1E8449", soft: "rgba(30,132,73,0.10)" },
  gold: { band: "#B7791F", soft: "rgba(183,121,31,0.12)" },
  blue: { band: "#2563EB", soft: "rgba(37,99,235,0.10)" },
  pink: { band: "#D63384", soft: "rgba(214,51,132,0.10)" },
  purple: { band: "#7E57C2", soft: "rgba(126,87,194,0.10)" },
};

function seen(key) {
  try {
    return localStorage.getItem(SEEN + key) === "1";
  } catch {
    return false;
  }
}

function markSeen(key) {
  try {
    localStorage.setItem(SEEN + key, "1");
  } catch {
    /* private mode: it simply shows again next time */
  }
}

/** Season greeting (Christmas, New Year, Democracy Day...): shown once per
 *  celebration to every signed-in user, automatically, on the day. */
export default function CelebrationGreeting() {
  const user = useSelector(selectCurrentUser);
  const [item, setItem] = useState(null);

  useEffect(() => {
    let alive = true;
    fetch(`${BASE}/api/notifications/celebrations/`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!alive) return;
        const next = (d?.items || []).find((i) => !seen(i.key));
        if (next) setItem(next);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const close = () => {
    if (item) markSeen(item.key);
    setItem(null);
  };

  const theme = THEMES[item?.theme] || THEMES.gold;
  const firstName = (user?.full_name || user?.username || "").trim().split(/\s+/)[0];

  return (
    <AnimatePresence>
      {item && (
        <Motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 p-4 sm:items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <Motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="greeting-title"
            className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl dark:bg-slate-900"
            initial={{ y: 40, scale: 0.96 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-2" style={{ backgroundColor: theme.band }} />
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute right-3 top-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="px-6 pb-6 pt-7 text-center">
              <Motion.div
                className="mx-auto grid h-20 w-20 place-items-center rounded-full text-5xl"
                style={{ backgroundColor: theme.soft }}
                initial={{ rotate: -12, scale: 0.6 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.1 }}
              >
                <span aria-hidden="true">{item.emoji || "🎉"}</span>
              </Motion.div>

              {firstName && (
                <p className="mt-5 text-sm font-medium text-slate-500 dark:text-slate-400">Hi {firstName},</p>
              )}
              <h2 id="greeting-title" className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.message}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
                — The SocialPulse team
              </p>

              <button
                type="button"
                onClick={close}
                className="btn btn-md mt-6 w-full text-white"
                style={{ backgroundColor: theme.band }}
              >
                Thank you!
              </button>
            </div>
          </Motion.div>
        </Motion.div>
      )}
    </AnimatePresence>
  );
}
