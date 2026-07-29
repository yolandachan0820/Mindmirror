import { redirect } from "next/navigation";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { TodayForm } from "@/components/today/today-form";
import { TodayResult } from "@/components/today/today-result";
import { getDictionary } from "@/lib/i18n/get-dictionary";

function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
}

export default async function TodayPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { locale, t } = await getDictionary();

  const entryDate = getTodayDateString();

  const { data: entry } = await supabase
    .from("entries")
    .select("id, content, mood_score")
    .eq("user_id", user.id)
    .eq("entry_date", entryDate)
    .maybeSingle();

  let analysis = null;
  if (entry) {
    const { data } = await supabase
      .from("entry_analyses")
      .select("summary, emotion_keywords, encouragement, status")
      .eq("entry_id", entry.id)
      .maybeSingle();
    analysis = data;
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <Logo />
        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-4">
            <Link
              href="/entries"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.entries}
            </Link>
            <Link
              href="/insights"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.insights}
            </Link>
            <Link
              href="/settings"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.settings}
            </Link>
          </nav>
          <LanguageSwitcher locale={locale} />
        </div>
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg">
          {entry ? (
            <TodayResult entry={entry} analysis={analysis} t={t.today} />
          ) : (
            <TodayForm t={t.today} />
          )}
        </div>
      </main>
    </div>
  );
}