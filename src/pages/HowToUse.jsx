import { useEffect, useState } from "react";
import { Link } from "react-router";
import { PlayCircle, Wallet, Globe, MessageSquare, Server, Smartphone, RotateCcw, ExternalLink } from "lucide-react";

const BASE = import.meta.env.VITE_BACKEND_BASE;

/** YouTube id from the usual link shapes, or null. */
function youTubeId(url) {
  try {
    const u = new URL(url);
    if (u.hostname === "youtu.be") return u.pathname.slice(1) || null;
    if (u.hostname.endsWith("youtube.com")) {
      if (u.searchParams.get("v")) return u.searchParams.get("v");
      const m = u.pathname.match(/^\/(shorts|embed|live)\/([^/?]+)/);
      if (m) return m[2];
    }
  } catch {
    /* not a URL */
  }
  return null;
}

const STEPS = [
  { icon: Wallet, title: "Fund your wallet", text: "Go to Fund Wallet and add money with card, bank transfer or crypto.", to: "/deposits" },
  { icon: Globe, title: "Choose a country", text: "Open USA Numbers or All Countries Numbers and tap the country you need.", to: "/virtual_numbers" },
  { icon: MessageSquare, title: "Choose the app", text: "Pick where you'll use the number: ChatGPT, WhatsApp, Telegram, Facebook and more." },
  { icon: Server, title: "Pick a server", text: "Choose Global Server 1 or Global Server 2. Each server shows its delivery rate before you pay." },
  { icon: Smartphone, title: "Buy and get your code", text: "Tap Buy number, enter it in the app, then tap Check SMS. Your code appears in seconds." },
  { icon: RotateCcw, title: "No code? You're refunded", text: "If no code arrives, cancel the number (or wait for the timer) and your money is released back to your wallet." },
];

export default function HowToUse() {
  const [videos, setVideos] = useState(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch(`${BASE}/api/notifications/tutorials/`)
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((d) => setVideos(Array.isArray(d?.items) ? d.items : []))
      .catch(() => setVideos([]));
  }, []);

  const playing = videos?.[current];
  const ytId = playing ? youTubeId(playing.url) : null;

  return (
    <div className="container-app py-8 md:py-12">
      <div className="mx-auto max-w-4xl">
        <p className="eyebrow flex items-center gap-2">
          <PlayCircle className="h-4 w-4" /> Help
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">How to use SocialPulse</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Watch the step-by-step videos, or follow the short guide below.
        </p>

        {/* Videos */}
        <div className="mt-8">
          {videos === null ? (
            <div className="card aspect-video animate-pulse bg-slate-100 dark:bg-slate-800" />
          ) : videos.length === 0 ? (
            <div className="card p-6 text-center text-sm text-slate-500 dark:text-slate-400">
              Video guides are coming soon. Meanwhile, the steps below show you everything.
            </div>
          ) : (
            <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
              <div className="card overflow-hidden p-0">
                {ytId ? (
                  <div className="aspect-video w-full bg-black">
                    <iframe
                      key={ytId}
                      className="h-full w-full"
                      src={`https://www.youtube-nocookie.com/embed/${ytId}?rel=0`}
                      title={playing.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <a
                    href={playing.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex aspect-video w-full items-center justify-center gap-2 bg-slate-900 text-white"
                  >
                    <ExternalLink className="h-5 w-5" /> Watch “{playing.title}”
                  </a>
                )}
                <div className="p-4">
                  <h2 className="font-bold text-slate-900 dark:text-white">{playing.title}</h2>
                  {playing.description && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{playing.description}</p>
                  )}
                </div>
              </div>

              {videos.length > 1 && (
                <ol className="space-y-2">
                  {videos.map((v, i) => {
                    const id = youTubeId(v.url);
                    const active = i === current;
                    return (
                      <li key={v.id}>
                        <button
                          type="button"
                          onClick={() => setCurrent(i)}
                          className={`flex w-full items-center gap-3 rounded-xl border p-2 text-left transition ${
                            active
                              ? "border-brand-500 bg-brand-50 dark:bg-brand-950/30"
                              : "border-slate-200 bg-white hover:border-brand-300 dark:border-slate-700 dark:bg-slate-900"
                          }`}
                        >
                          {id ? (
                            <img
                              src={`https://img.youtube.com/vi/${id}/mqdefault.jpg`}
                              alt=""
                              loading="lazy"
                              className="h-12 w-20 shrink-0 rounded-md object-cover"
                            />
                          ) : (
                            <span className="grid h-12 w-20 shrink-0 place-items-center rounded-md bg-slate-200 dark:bg-slate-700">
                              <PlayCircle className="h-5 w-5 text-slate-500" />
                            </span>
                          )}
                          <span className="min-w-0">
                            <span className="block text-[11px] font-semibold text-brand-700 dark:text-brand-300">
                              Step {i + 1}
                            </span>
                            <span className="line-clamp-2 text-sm font-medium text-slate-800 dark:text-slate-100">
                              {v.title}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          )}
        </div>

        {/* Written guide */}
        <h2 className="mt-12 text-lg font-bold text-slate-900 dark:text-white">Buy a number in 6 steps</h2>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title} className="card flex gap-3 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {i + 1}. {s.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{s.text}</p>
                  {s.to && (
                    <Link to={s.to} className="mt-2 inline-block text-sm font-semibold text-brand-700 hover:underline dark:text-brand-300">
                      Go there →
                    </Link>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
          Still stuck? <Link to="/support" className="font-semibold text-brand-700 hover:underline dark:text-brand-300">Chat with support</Link>.
        </p>
      </div>
    </div>
  );
}
