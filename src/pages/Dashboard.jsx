import { DashboardSkeleton } from "../components/Skeleton";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import {
  logout,
  selectCurrentUser,
  selectAuthToken,
  selectAuthSummary,
  fetchUserProfile,
} from "../features/auth/authSlice";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { availableBalance } from "../utils/wallet";
import {
  Smartphone, BarChart3, Rocket, DollarSign, Plus, ChevronDown, Gift,
  Phone, Globe, ShieldCheck, Receipt, ReceiptText, ArrowRight, Wifi, RefreshCw,
} from "lucide-react";
import DiscoverRows from "../components/dashboard/DiscoverRows";
import SellingFast from "../components/dashboard/SellingFast";
import EsimShowcase from "../components/dashboard/EsimShowcase";
import RecentHistory from "../components/dashboard/RecentHistory";
import { useNumberCatalog } from "../components/numbers/catalog";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector(selectCurrentUser);
  const summary = useSelector(selectAuthSummary);
  const token = useSelector(selectAuthToken);

  const [loading, setLoading] = useState(() => !(user && summary));

  // The money/number totals sit behind "More" so the home page stays calm.
  const [showStats, setShowStats] = useState(false);
  const allowed = useNumberCatalog();

  useEffect(() => {
    if (!token) {
      dispatch(logout());
      navigate("/login");
      return;
    }
    // Render cached data instantly if we have it, but always refresh in the
    // background so stats + recent activity update the moment we open the dashboard.
    const hasCache = Boolean(user && summary);
    if (hasCache) setLoading(false);
    dispatch(fetchUserProfile(token))
      .unwrap()
      .catch(() => {
        if (!hasCache) {
          dispatch(logout());
          navigate("/login");
        }
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const wallet = user?.wallet;

  const formatCurrency = (amount, currency) => {
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: currency || "NGN",
      }).format(amount || 0);
    } catch {
      return `${currency || "₦"}${(amount || 0).toFixed(2)}`;
    }
  };

  // Compact form for the summary stat tiles: no decimals, so large figures
  // (up to tens of millions) fit inside the small mobile cards without clipping.
  const formatStatMoney = (amount, currency) => {
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency",
        currency: currency || "NGN",
        maximumFractionDigits: 0,
      }).format(amount || 0);
    } catch {
      return `${currency || "₦"}${Math.round(amount || 0).toLocaleString()}`;
    }
  };

  if (loading) return <DashboardSkeleton />;

  if (!user || !summary)
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base">
          Dashboard data not available.
        </p>
      </div>
    );

  const totalDeposited = summary.totals?.deposited ?? 0;
  const overallSpent = summary.totals?.overall_spending ?? 0;
  const numbersPurchased = summary.counts?.numbers_purchased ?? 0;
  const boostRequests = summary.counts?.boost_requests ?? 0;

  const stats = [
    { title: "Numbers Purchased", value: numbersPurchased, icon: Smartphone, bg: "bg-brand-50 dark:bg-brand-950", fg: "text-brand-700 dark:text-brand-300", to: "/number_history" },
    { title: "Boost Requests", value: boostRequests, icon: Rocket, bg: "bg-brand-50 dark:bg-brand-950", fg: "text-brand-700 dark:text-brand-300", to: "/boost_history" },
    { title: "Total Deposited", value: formatStatMoney(totalDeposited, wallet?.currency), icon: DollarSign, bg: "bg-emerald-50 dark:bg-emerald-950", fg: "text-emerald-700 dark:text-emerald-400" },
    { title: "Total Spent", value: formatStatMoney(overallSpent, wallet?.currency), icon: BarChart3, bg: "bg-slate-100 dark:bg-slate-800", fg: "text-slate-600 dark:text-slate-300" },
  ];

  const recent = summary.recent || {};
  const money = (amount, currency) => formatCurrency(amount, currency || wallet?.currency);

  // Quick actions. `to` = live route; `soon` = not yet integrated.
  const services = [
    { title: "USA Numbers", desc: "Instant OTP numbers", icon: Phone, bg: "bg-brand-50 dark:bg-brand-950", fg: "text-brand-700 dark:text-brand-300", to: "/usa_numbers" },
    { title: "All Countries", desc: "Numbers by country", icon: Globe, bg: "bg-brand-50 dark:bg-brand-950", fg: "text-brand-700 dark:text-brand-300", to: "/virtual_numbers" },
    { title: "Buy eSIM", desc: "Data for 190+ countries", icon: Wifi, bg: "bg-brand-50 dark:bg-brand-950", fg: "text-brand-700 dark:text-brand-300", to: "/esim" },
    { title: "Rent US Number", desc: "Hold a number for days", icon: RefreshCw, bg: "bg-brand-50 dark:bg-brand-950", fg: "text-brand-700 dark:text-brand-300", to: "/rent_number" },
    { title: "Boost Social", desc: "Grow your presence", icon: Rocket, bg: "bg-brand-50 dark:bg-brand-950", fg: "text-brand-700 dark:text-brand-300", to: "/boost" },
    { title: "Transactions", desc: "History & receipts", icon: ReceiptText, bg: "bg-brand-50 dark:bg-brand-950", fg: "text-brand-700 dark:text-brand-300", to: "/transactions" },
    { title: "VPN & Proxies", desc: "Fast, secure access", icon: ShieldCheck, bg: "bg-slate-100 dark:bg-slate-800", fg: "text-slate-600 dark:text-slate-300", soon: true },
    { title: "Pay Bills", desc: "Utilities & more", icon: Receipt, bg: "bg-slate-100 dark:bg-slate-800", fg: "text-slate-600 dark:text-slate-300", soon: true },
  ];

  const goSoon = (title) => toast.info(`${title} is coming soon.`);

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950">
      <div className="container-app py-6 md:py-10">
        {/* ---- Greeting + wallet balance; totals open under "More" ---- */}
        <div className="mb-4 rounded-xl border border-brand-900 bg-brand-900 p-5 text-white shadow-sm dark:bg-brand-950 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h1 className="break-words text-xl font-semibold text-white sm:text-2xl">
                Hi, {(user.full_name || user.username || "").trim().split(/\s+/)[0]}
              </h1>
              <p className="mt-4 text-sm text-brand-200">Wallet balance</p>
              <p className="mt-1 whitespace-nowrap text-[1.65rem] font-bold leading-tight tabular-nums text-white min-[400px]:text-3xl sm:text-4xl">
                {formatCurrency(availableBalance(wallet), wallet?.currency)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate("/deposits")}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-brand-900 transition hover:bg-brand-50"
            >
              <Plus size={16} /> Fund
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowStats((v) => !v)}
            aria-expanded={showStats}
            className="mt-5 inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1 text-xs font-semibold text-brand-100 transition hover:bg-white/10"
          >
            {showStats ? "Hide stats" : "More stats"}
            <ChevronDown size={14} className={`transition-transform ${showStats ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence initial={false}>
            {showStats && (
              <Motion.div
                key="stats"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-2 gap-2 pt-4 lg:grid-cols-4">
                  {stats.map((s) => {
                    const Icon = s.icon;
                    return (
                      <button
                        key={s.title}
                        type="button"
                        onClick={s.to ? () => navigate(s.to) : undefined}
                        className={`min-w-0 rounded-lg bg-white/10 p-3 text-left ${s.to ? "transition hover:bg-white/15" : "cursor-default"}`}
                      >
                        <Icon size={16} className="text-brand-200" />
                        <p className="mt-2 break-words text-base font-bold leading-tight tabular-nums text-white sm:text-lg">{s.value}</p>
                        <p className="truncate text-[11px] text-brand-200">{s.title}</p>
                      </button>
                    );
                  })}
                </div>
              </Motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ---- Apps + countries, slowly moving ---- */}
        <DiscoverRows allowed={allowed} />

        {/* ---- eSIM: what it is + popular destinations with prices ---- */}
        <EsimShowcase />

        {/* ---- What people are buying most ---- */}
        <SellingFast allowed={allowed} />

        {/* ---- Refer & Earn (until the one-time ₦500 is earned) ---- */}
        {!user.referral_bonus_claimed && (
          <button
            type="button"
            onClick={() => navigate("/refer")}
            className="card card-hover mb-10 flex w-full items-center gap-4 border-brand-200 bg-brand-50 p-4 text-left dark:border-brand-900 dark:bg-brand-950/40 sm:p-5"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-600 text-white">
              <Gift size={22} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold text-slate-900 dark:text-white">Refer &amp; earn up to ₦500</span>
              <span className="block text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
                Invite a friend. When they make their first deposit, ₦500 goes into your wallet.
              </span>
            </span>
            <span className="hidden shrink-0 items-center gap-1 rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white sm:inline-flex">
              Invite friends <ArrowRight size={14} />
            </span>
            <ArrowRight size={18} className="shrink-0 text-brand-700 dark:text-brand-300 sm:hidden" />
          </button>
        )}

        {/* ---- Our Services (visible quick actions) ---- */}
        <div className="mb-3 flex items-end justify-between">
          <div>
            <p className="eyebrow">Quick actions</p>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">Our Services</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {services.map((s) => {
            const Icon = s.icon;
            const body = (
              <div className={`relative card card-hover h-full p-4 sm:p-5 text-left ${s.soon ? "opacity-95" : ""}`}>
                {s.soon && (
                  <span className="absolute top-2.5 right-2.5 text-[9px] font-bold uppercase tracking-wide bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 rounded-full px-2 py-0.5">
                    Soon
                  </span>
                )}
                <span className={`grid place-items-center w-10 h-10 rounded-lg ${s.bg}`}>
                  <Icon size={20} className={s.fg} />
                </span>
                <p className="mt-3 font-semibold text-sm text-slate-900 dark:text-white">{s.title}</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{s.desc}</p>
                {!s.soon && (
                  <span className="mt-2 inline-flex text-brand-700 dark:text-brand-400">
                    <ArrowRight size={15} />
                  </span>
                )}
              </div>
            );
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => (s.soon ? goSoon(s.title) : navigate(s.to))}
                className={s.soon ? "cursor-default" : ""}
              >
                {body}
              </button>
            );
          })}
        </div>

        {/* ---- Recent history as small cards ---- */}
        <RecentHistory recent={recent} money={money} />
      </div>
    </div>
  );
}