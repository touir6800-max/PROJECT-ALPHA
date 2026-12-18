import { Languages } from "lucide-react";

import { useI18n } from "@/lib/i18n";

export function LanguageSwitcher() {
  const { lang, toggleLang, t } = useI18n();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={t.switchToAria}
      className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors duration-300 ease-in-out hover:border-steady/60 focus-visible:border-steady/60 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40"
    >
      <Languages className="size-3.5" aria-hidden />
      <span lang={lang === "en" ? "ar" : "en"}>{t.switchTo}</span>
    </button>
  );
}
