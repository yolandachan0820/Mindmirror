import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { StreakIndicator } from "@/components/streak-indicator";
import { RecentEntriesLink } from "@/components/recent-entries-link";
import { LanguageSwitcher } from "@/components/language-switcher";
import { createClient } from "@/lib/supabase/server";
import { getDictionary } from "@/lib/i18n/get-dictionary";

async function getHomeData() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { currentStreak: 0, hasEntries: false };
  }

  const { data: streak } = await supabase
    .from("user_streaks")
    .select("current_streak")
    .eq("user_id", user.id)
    .maybeSingle();

  const { count } = await supabase
    .from("entries")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id);

  return {
    currentStreak: streak?.current_streak ?? 0,
    hasEntries: (count ?? 0) > 0,
  };
}

export default async function HomePage() {
  const { currentStreak, hasEntries } = await getHomeData();
  const { locale, t } = await getDictionary();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <Logo />
        <LanguageSwitcher locale={locale} />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="flex max-w-md flex-col items-center gap-8 animate-fade-in">
          <p className="text-balance text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-3xl">
            {t.home.slogan1}
            <br />
            {t.home.slogan2}
          </p>

          <Button asChild size="lg">
            <Link href="/today">{t.home.cta}</Link>
          </Button>

          <div className="flex flex-col items-center gap-4">
            <StreakIndicator currentStreak={currentStreak} t={t.home} />
            <RecentEntriesLink hasEntries={hasEntries} label={t.home.recentEntries} />
          </div>
        </div>
      </main>

      <footer className="px-6 py-6 text-center sm:px-10">
        <Link
          href="/privacy"
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          {t.home.privacy}
        </Link>
      </footer>
    </div>
  );
}