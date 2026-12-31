import { useEffect, useState } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import {
  Gift, Copy, Share2, UserPlus, CreditCard, Wallet, Users, BadgeCheck, Clock, ArrowLeft,
} from "lucide-react";
import { getUserAccess } from "../features/auth/token";
import { PlatformIcon } from "../components/numbers/PlatformPicker";

const BASE = import.meta.env.VITE_BACKEND_BASE;
const naira = (n) => `₦${Number(n || 0).toLocaleString()}`;

const STEPS = [
  { icon: Share2, title: "Share your link", text: "Send your invite link or code to a friend." },
  { icon: UserPlus, title: "Friend signs up", text: "They create an account using your link or code." },
  { icon: CreditCard, title: "They fund their wallet", text: "As soon as their first deposit goes through…" },
  { icon: Wallet, title: "You get ₦500", text: "₦500 goes straight into your wallet." },
];

function copyText(text, label) {
  navigator.clipboard?.writeText(text).then(
    () => toast.success(`${label} copied!`),
    () => toast.error("Couldn't copy — please copy it manually."),
  );
}

/** Refer & Earn: invite friends, earn up to ₦500 (paid once, into the wallet). */
export default function ReferEarn() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    fetch(`${BASE}/api/referrals/`, { headers: { Authorization: `Bearer ${getUserAccess()}` } })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error())))
      .then((d) => alive && setData(d))
      .catch(() => alive && setError("Couldn't load your referral details. Please refresh."));
    return () => {
      alive = false;
    };
  }, []);

  const max = data?.max_ngn ?? 500;
  const earned = data?.earned_ngn ?? 0;
  const pct = Math.min(100, Math.round((earned / (max || 1)) * 100));
  const link = data ? `${window.location.origin}/register?ref=${data.code}` : "";
  const message = `Join me on SocialPulse Global — get OTP numbers for WhatsApp, ChatGPT, Telegram and more. Sign up with my link: ${link}`;
  const enc = encodeURIComponent;
  const shares = [
    { id: "whatsapp", name: "WhatsApp", href: `https://wa.me/?text=${enc(message)}` },
    { id: "telegram", name: "Telegram", href: `https://t.me/share/url?url=${enc(link)}&text=${enc("Join me on SocialPulse Global")}` },
    { id: "twitter", name: "X", href: `https://x.com/intent/post?text=${enc(message)}` },
    { id: "facebook", name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(link)}` },
  ];
  const nativeShare = async () => {
    try {
      await navigator.share({ title: "SocialPulse Global", text: message, url: link });
    } catch {
      /* closed */
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950">
      <div className="container-app max-w-4xl py-6 md:py-10">
        <Link to="/dashboard" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-brand-700 dark:text-slate-400">
          <ArrowLeft size={15} /> Dashboard
        </Link>

        {/* ---- Hero: the offer + progress to ₦500 ---- */}
        <section className="rounded-xl bg-brand-900 p-5 text-white shadow-sm dark:bg-brand-950 sm:p-8">
          <div className="flex items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10">
              <Gift size={24} className="text-brand-200" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-brand-200">Refer &amp; Earn</p>
              <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Earn up to {naira(max)}</h1>
              <p className="mt-2 max-w-xl text-sm text-brand-100">
                Invite a friend. When they sign up with your link and make their first deposit,{" "}
                <strong className="text-white">{naira(max)}</strong> lands in your wallet.
              </p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-baseline justify-between text-sm">
              <span className="text-brand-100">
                <strong className="text-lg text-white tabular-nums">{naira(earned)}</strong> of {naira(max)} earned
              </span>
              {data?.claimed && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-200">
                  <BadgeCheck size={13} /> Bonus received
                </span>
              )}
            </div>
            <div
              className="mt-2 h-2.5 overflow-hidden rounded-full bg-white/15"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={max}
              aria-valuenow={earned}
              aria-label="Referral bonus earned"
            >
              <div className="h-full rounded-full bg-brand-300 transition-[width] duration-700" style={{ width: `${pct}%` }} />
            </div>
          </div>
        </section>

        {error && (
          <p className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/40 dark:text-rose-300">
            {error}
          </p>
        )}

        {/* ---- Share ---- */}
        <section className="card mt-5 p-5 sm:p-6">
          <h2 className="font-bold text-slate-900 dark:text-white">Your invite</h2>
          {!data ? (
            <div className="mt-4 h-24 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
          ) : (
            <>
              <div className="mt-4 grid gap-3 sm:grid-cols-[auto_1fr]">
                <div>
                  <p className="label">Code</p>
                  <button
                    type="button"
                    onClick={() => copyText(data.code, "Code")}
                    className="flex w-full items-center justify-between gap-4 rounded-lg border border-dashed border-brand-400 bg-brand-50 px-4 py-2.5 dark:border-brand-700 dark:bg-brand-950/40"
                  >
                    <span className="font-mono text-lg font-bold tracking-[0.2em] text-brand-900 dark:text-brand-100">{data.code}</span>
                    <Copy size={16} className="text-brand-700 dark:text-brand-300" />
                  </button>
                </div>
                <div className="min-w-0">
                  <p className="label">Invite link</p>
                  <div className="flex gap-2">
                    <span className="min-w-0 flex-1 truncate rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 font-mono text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-200">
                      {link}
                    </span>
                    <button type="button" onClick={() => copyText(link, "Invite link")} className="btn btn-md btn-primary shrink-0">
                      <Copy size={16} /> Copy
                    </button>
                  </div>
                </div>
              </div>

              <p className="label mt-5">Share on</p>
              <div className="flex flex-wrap gap-2">
                {shares.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-slate-700 transition hover:border-brand-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <PlatformIcon platform={{ id: s.id, name: s.name }} size="h-7 w-7 text-[10px]" />
                    {s.name}
                  </a>
                ))}
                {typeof navigator !== "undefined" && navigator.share && (
                  <button
                    type="button"
                    onClick={nativeShare}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-2.5 pr-3.5 text-sm font-medium text-slate-700 transition hover:border-brand-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    <Share2 size={16} className="text-brand-700 dark:text-brand-400" /> More
                  </button>
                )}
              </div>
            </>
          )}
        </section>

        {/* ---- Stats ---- */}
        <section className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Friends joined", value: data?.joined ?? "–", icon: Users },
            { label: "Deposited", value: data?.deposited ?? "–", icon: BadgeCheck },
            { label: "Earned", value: data ? naira(earned) : "–", icon: Wallet },
          ].map((s) => (
            <div key={s.label} className="card p-3 sm:p-4">
              <s.icon size={17} className="text-brand-600 dark:text-brand-400" />
              <p className="mt-2 text-lg font-bold tabular-nums text-slate-900 dark:text-white sm:text-xl">{s.value}</p>
              <p className="truncate text-[11px] text-slate-500 dark:text-slate-400 sm:text-xs">{s.label}</p>
            </div>
          ))}
        </section>

        {/* ---- How it works ---- */}
        <section className="mt-8">
          <p className="eyebrow">Simple</p>
          <h2 className="mt-0.5 text-lg font-bold text-slate-900 dark:text-white sm:text-xl">How it works</h2>
          <ol className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {STEPS.map((st, i) => (
              <li key={st.title} className="card relative p-3.5 sm:p-4">
                <span className="absolute right-3 top-3 text-xs font-bold text-slate-300 dark:text-slate-600">0{i + 1}</span>
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 dark:bg-brand-950">
                  <st.icon size={19} className="text-brand-700 dark:text-brand-300" />
                </span>
                <p className="mt-3 text-sm font-semibold text-slate-900 dark:text-white">{st.title}</p>
                <p className="mt-0.5 text-xs leading-snug text-slate-500 dark:text-slate-400">{st.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ---- Friends ---- */}
        <section className="mt-8">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white sm:text-xl">Your friends</h2>
          <div className="card mt-3 overflow-hidden p-0">
            {!data || data.friends.length === 0 ? (
              <div className="px-4 py-10 text-center">
                <UserPlus size={22} className="mx-auto text-slate-400" />
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                  No one has joined with your link yet. Share it to start earning.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {data.friends.map((f, i) => (
                  <li key={i} className="flex items-center gap-3 px-4 py-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50 text-sm font-bold uppercase text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                      {f.name[0]}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-white">{f.name}</p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Joined {f.joined_at ? new Date(f.joined_at).toLocaleDateString() : ""}
                      </p>
                    </div>
                    {f.deposited ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
                        <BadgeCheck size={12} /> Deposited
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 dark:bg-amber-950 dark:text-amber-400">
                        <Clock size={12} /> No deposit yet
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <p className="mt-6 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          The {naira(max)} bonus is paid once per account, the first time a friend you invited has a deposit
          go through. Signing up alone does not count. It is added to your wallet in your wallet currency and can be spent on any service.
        </p>
      </div>
    </div>
  );
}
