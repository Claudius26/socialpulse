// Real brand logos for the platform tiles. Bundled SVG paths from Simple Icons
// (no network needed); brands Simple Icons doesn't carry fall back to the
// site's favicon, then to the coloured letter tile.
import {
  siWhatsapp, siTelegram, siSignal, siWechat, siViber, siLine, siKakaotalk,
  siFacebook, siInstagram, siX, siSnapchat, siTiktok, siReddit, siPinterest,
  siGmail, siProtonmail, siIcloud, siSpotify, siNetflix, siSteam, siTinder,
  siOkcupid, siBadoo, siCashapp, siVenmo, siZelle, siPaypal, siWise, siRevolut,
  siMonzo, siBinance, siCoinbase, siOkx, siKucoin, siEbay, siAliexpress,
  siShopify, siEtsy, siUber, siLyft, siDoordash, siUbereats, siYoutube,
  siTwitch, siDiscord, siGithub, siGitlab, siStackoverflow, siQuora,
} from "simple-icons";

const ICONS = {
  whatsapp: siWhatsapp, telegram: siTelegram, signal: siSignal, wechat: siWechat,
  viber: siViber, line: siLine, kakaotalk: siKakaotalk, facebook: siFacebook,
  instagram: siInstagram, twitter: siX, snapchat: siSnapchat, tiktok: siTiktok,
  reddit: siReddit, pinterest: siPinterest, gmail: siGmail, protonmail: siProtonmail,
  icloud: siIcloud, spotify: siSpotify, netflix: siNetflix, steam: siSteam,
  tinder: siTinder, okcupid: siOkcupid, badoo: siBadoo, cashapp: siCashapp,
  venmo: siVenmo, zelle: siZelle, paypal: siPaypal, wise: siWise, revolut: siRevolut,
  monzo: siMonzo, binance: siBinance, coinbase: siCoinbase, okx: siOkx,
  kucoin: siKucoin, ebay: siEbay, aliexpress: siAliexpress, shopify: siShopify,
  etsy: siEtsy, uber: siUber, lyft: siLyft, doordash: siDoordash,
  ubereats: siUbereats, youtube: siYoutube, twitch: siTwitch, discord: siDiscord,
  github: siGithub, gitlab: siGitlab, stackoverflow: siStackoverflow, quora: siQuora,
};

// Sites whose logo isn't in Simple Icons: we show their favicon instead.
const DOMAINS = {
  openai: "chatgpt.com", amazon: "amazon.com", outlook: "outlook.live.com",
  yahoo: "yahoo.com", linkedin: "linkedin.com", trustwallet: "trustwallet.com",
  metamask: "metamask.io", olx: "olx.com", avito: "avito.ru", bolt: "bolt.eu",
  imo: "imo.im", grindr: "grindr.com", hinge: "hinge.co", bybit: "bybit.com",
  bitget: "bitget.com", match: "match.com", craigslist: "craigslist.org",
  chime: "chime.com", starling: "starlingbank.com", bumble: "bumble.com",
  pof: "pof.com",
};

/** `{ path, hex }` for a bundled logo, or null. */
export function brandIcon(id) {
  const icon = ICONS[id];
  return icon ? { path: icon.path, hex: `#${icon.hex}` } : null;
}

/** Favicon URL for brands without a bundled logo, or null. */
export function brandFavicon(id) {
  const domain = DOMAINS[id];
  return domain ? `https://www.google.com/s2/favicons?domain=${domain}&sz=64` : null;
}

/** True when white on this colour would be hard to read (Snapchat yellow…). */
export function isLightColour(hex) {
  const n = parseInt(String(hex).replace("#", ""), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 186;
}
