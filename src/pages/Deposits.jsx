import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import { Wallet, ArrowRight, CreditCard, Bitcoin, Info } from "lucide-react";
import { selectCurrentUser, selectAuthToken } from "../features/auth/authSlice";

const SYMBOLS = { NGN: "₦", GHS: "₵", KES: "KSh", ZAR: "R", XOF: "CFA", XAF: "FCFA", UGX: "USh", USD: "$" };

// Minimum crypto deposit (USD). The backend enforces the same figure and tells
// us what it is in the user's wallet currency (GET /api/deposit/crypto/limits/).
const CRYPTO_MIN_USD = 5;

const METHODS = [
  { id: "flutterwave", label: "Card / Bank", icon: CreditCard, hint: "Via Flutterwave" },
  { id: "crypto", label: "Crypto", icon: Bitcoin, hint: `USDT, BTC & more · min $${CRYPTO_MIN_USD}` },
];

function Deposits() {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("flutterwave");
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);
  const cur = user?.wallet?.currency || "NGN";
  const sym = SYMBOLS[cur] || `${cur} `;
  const token = useSelector(selectAuthToken);
  // Crypto minimum in the wallet currency (e.g. N7,502 for $5), from the server.
  const [cryptoMin, setCryptoMin] = useState(null);

  useEffect(() => {
    if (!token) return;
    let alive = true;
    fetch(`${import.meta.env.VITE_BACKEND_BASE}/api/deposit/crypto/limits/`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => alive && d && setCryptoMin(d.min_amount ?? null))
      .catch(() => {});
    return () => { alive = false; };
  }, [token]);

  const fmtLocal = (v) => `${sym}${Number(v).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
  const cryptoMinLabel = cryptoMin != null && cur !== "USD"
    ? `$${CRYPTO_MIN_USD} (≈ ${fmtLocal(cryptoMin)})`
    : `$${CRYPTO_MIN_USD}`;

  const handleNext = () => {
    if (!amount || Number(amount) <= 0) {
      alert("Please enter a valid amount.");
      return;
    }
    if (method === "crypto" && cryptoMin != null && Number(amount) < cryptoMin) {
      alert(`The minimum crypto deposit is ${cryptoMinLabel}.`);
      return;
    }
    navigate(`/deposit/confirm?amount=${amount}&method=${method}`);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="card w-full max-w-md p-6 sm:p-8"
      >
        <div className="flex flex-col items-center text-center space-y-3">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-lg bg-brand-50 dark:bg-brand-950">
            <Wallet className="text-brand-700 dark:text-brand-300 w-7 h-7" />
          </span>

          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50">Deposit Funds</h2>

          <p className="text-slate-600 dark:text-slate-300 text-sm">
            Add money to your wallet securely
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <div>
            <label className="label">Enter Amount ({sym})</label>
            <input
              type="number"
              placeholder={`Amount in ${cur}`}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="input"
            />
          </div>

          <div>
            <label className="label">Payment Method</label>
            <div className="grid grid-cols-2 gap-3">
              {METHODS.map((m) => {
                const active = method === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`flex flex-col items-center gap-1 rounded-lg border p-4 transition ${
                      active
                        ? "border-brand-500 bg-brand-50 dark:bg-brand-950/50 ring-2 ring-brand-500/30"
                        : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                    }`}
                  >
                    <m.icon size={22} className={active ? "text-brand-600 dark:text-brand-400" : "text-slate-500 dark:text-slate-400"} />
                    <span className={`text-sm font-medium ${active ? "text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-300"}`}>
                      {m.label}
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">{m.hint}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {method === "crypto" && (
            <div className="flex items-start gap-2 rounded-xl border border-amber-200 dark:border-amber-900 bg-amber-50 dark:bg-amber-950/40 p-3 text-amber-800 dark:text-amber-200">
              <Info size={16} className="shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm">
                Minimum crypto deposit: <span className="font-semibold">{cryptoMinLabel}</span>
                {method === "crypto" && cryptoMin != null && amount && Number(amount) < cryptoMin && (
                  <span className="block mt-0.5 font-medium text-rose-600 dark:text-rose-400">
                    Your amount is below the minimum.
                  </span>
                )}
              </p>
            </div>
          )}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleNext}
            className="btn btn-md btn-primary w-full"
          >
            Next <ArrowRight size={16} />
          </motion.button>

          <p className="text-center text-slate-500 dark:text-slate-400 text-xs">
            {method === "crypto"
              ? "Pay in crypto — your wallet is credited automatically after confirmation."
              : "You'll be charged the equivalent in NGN at checkout."}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Deposits;
