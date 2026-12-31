import { Link } from "react-router";
import { PlayCircle } from "lucide-react";
import COUNTRIES from "../../data/countries";
import PLATFORMS from "../../data/platforms";
import { Flag } from "./CountryPicker";
import { PlatformIcon } from "./PlatformPicker";
import { POPULAR_COUNTRIES, POPULAR_PLATFORMS, useNumberCatalog } from "./catalog";

const SHOW_COUNTRIES = [...POPULAR_COUNTRIES, "ZA", "KE", "MX", "ES", "IT", "TR", "VN", "TH"];

/** Landing-page strip: the countries we sell numbers from and the apps people
 *  verify with them (ChatGPT, WhatsApp, ...). Only what is switched on. */
export default function CoverageShowcase({ signedIn }) {
  const allowed = useNumberCatalog();
  const countries = SHOW_COUNTRIES.map((c) => COUNTRIES.find((x) => x.code === c))
    .filter(Boolean)
    .filter((c) => !allowed.countries || allowed.countries.has(c.code));
  const apps = POPULAR_PLATFORMS.map((id) => PLATFORMS.find((p) => p.id === id))
    .filter(Boolean)
    .filter((p) => !allowed.platforms || allowed.platforms.has(p.id));
  const total = allowed.countries ? allowed.countries.size : null;
  const buyTo = signedIn ? "/virtual_numbers" : "/register";

  return (
    <section id="countries" className="section">
      <div className="container-app">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Countries & apps</p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Numbers from {total && total > 20 ? `${total}+` : "100+"} countries
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Pick a country, pick the app, and receive your verification code in seconds.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-5">
          {countries.map((c) => (
            <Link
              key={c.code}
              to={buyTo}
              className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 transition hover:border-brand-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-brand-700"
            >
              <Flag code={c.code} />
              <span className="truncate text-sm font-medium text-slate-800 dark:text-slate-100">{c.name}</span>
            </Link>
          ))}
        </div>

        <h3 className="mt-12 text-center text-lg font-semibold">Verify on the apps you use</h3>
        <div className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2">
          {apps.map((p) => (
            <span
              key={p.id}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 text-sm font-medium text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            >
              <PlatformIcon platform={p} size="h-7 w-7 text-[10px]" />
              {p.name}
            </span>
          ))}
          <span className="inline-flex items-center rounded-full border border-dashed border-slate-300 px-3 py-1 text-sm text-slate-500 dark:border-slate-700">
            + many more
          </span>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link to={buyTo} className="btn btn-md btn-primary">
            Get a number
          </Link>
          <Link to="/how-to-use" className="btn btn-md btn-outline">
            <PlayCircle className="h-4 w-4" /> Watch how it works
          </Link>
        </div>
      </div>
    </section>
  );
}
