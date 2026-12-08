import { Megaphone, PackagePlus, Tag, Wrench } from "lucide-react";

export const KINDS = {
  update: { label: "Update", icon: Megaphone, tone: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300" },
  new_service: { label: "New service", icon: PackagePlus, tone: "bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300" },
  promo: { label: "Promo", icon: Tag, tone: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" },
  maintenance: { label: "Maintenance", icon: Wrench, tone: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300" },
};

export const kindOf = (k) => KINDS[k] || KINDS.update;

export const isExternal = (url = "") => /^https:\/\//i.test(url);
