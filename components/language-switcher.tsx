"use client";

import { useRouter } from "next/navigation";

import type { Locale } from "@/lib/i18n/dictionary";
import { LOCALE_COOKIE } from "@/lib/i18n/constants";

interface LanguageSwitcherProps {
  locale: Locale;
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const router = useRouter();

  function switchTo(next: Locale) {
    if (next === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000`;
    router.refresh();
  }

  return (
    <div className="flex items-center gap-1 text-sm text-muted-foreground">
      <button
        type="button"
        onClick={() => switchTo("zh")}
        className={
          locale === "zh"
            ? "font-medium text-foreground"
            : "transition-colors hover:text-foreground"
        }
      >
        中
      </button>
      <span className="text-border">/</span>
      <button
        type="button"
        onClick={() => switchTo("en")}
        className={
          locale === "en"
            ? "font-medium text-foreground"
            : "transition-colors hover:text-foreground"
        }
      >
        EN
      </button>
    </div>
  );
}