import { Megaphone, Sparkles, Tag, Wrench } from "lucide-react";

export const KINDS = {
  update: { label: "Update", icon: Megaphone, tone: "bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300" },
  new_service: { label: "New service", icon: Sparkles, tone: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" },
  promo: { label: "Promo", icon: Tag, tone: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300" },
  maintenance: { label: "Maintenance", icon: Wrench, tone: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300" },
};

export const kindOf = (k) => KINDS[k] || KINDS.update;

export const isExternal = (url = "") => /^https:\/\//i.test(url);
