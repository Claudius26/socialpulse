import { Link } from "react-router";
import Marquee from "./Marquee";
import COUNTRIES from "../../data/countries";
import PLATFORMS from "../../data/platforms";
import { Flag } from "../numbers/CountryPicker";
import { PlatformIcon } from "../numbers/PlatformPicker";
import { POPULAR_COUNTRIES, POPULAR_PLATFORMS, buyLink } from "../numbers/catalog";

const MORE_PLATFORMS = ["linkedin", "amazon", "outlook", "yahoo", "netflix", "spotify", "tinder", "binance", "coinbase", "uber", "wechat", "viber"];
const MORE_COUNTRIES = ["ZA", "KE", "AE", "ES", "IT", "PL", "SE", "MX", "AU", "JP"];

const chip =
  "inline-flex shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-3.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-brand-400 hover:text-brand-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-brand-600";

/** Two slow-moving rows under the welcome card: apps with their logos, then
 *  countries with their flags. Only what's switched on is shown. */
export default function DiscoverRows({ allowed }) {
  const platforms = [...new Set([...POPULAR_PLATFORMS, ...MORE_PLATFORMS])]
    .map((id) => PLATFORMS.find((p) => p.id === id))
    .filter((p) => p && (!allowed.platforms || allowed.platforms.has(p.id)));
  const countries = [...new Set([...POPULAR_COUNTRIES, ...MORE_COUNTRIES])]
    .map((code) => COUNTRIES.find((c) => c.code === code))
    .filter((c) => c && (!allowed.countries || allowed.countries.has(c.code)));

  return (
    <section className="mb-8 space-y-2.5" aria-label="Apps and countries">
      {platforms.length > 0 && (
        <Marquee seconds={48} label="Apps you can get codes for">
          {platforms.map((p) => (
            <Link key={p.id} to={`/virtual_numbers?service=${p.id}`} className={chip}>
              <PlatformIcon platform={p} size="h-7 w-7 text-[10px]" />
              {p.name.replace(/\s*\(.*\)$/, "")}
            </Link>
          ))}
        </Marquee>
      )}
      {countries.length > 0 && (
        <Marquee seconds={56} label="Countries with numbers">
          {countries.map((c) => (
            <Link key={c.code} to={buyLink(c.code)} className={`${chip} pl-2.5`}>
              <Flag code={c.code} className="h-4 w-6" />
              {c.name}
            </Link>
          ))}
        </Marquee>
      )}
    </section>
  );
}
