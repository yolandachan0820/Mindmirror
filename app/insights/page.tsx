import Link from "next/link";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { formatEntryDate } from "@/lib/date";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function InsightsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { locale, t } = await getDictionary();

  const { count: entryCount } = await supabase
    .from("entries")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id);

  const { data: weeklySummaries } = await supabase
    .from("weekly_summaries")
    .select("week_start_date, summary, avg_mood_score, entry_count, status")
    .eq("user_id", user.id)
    .order("week_start_date", { ascending: false });

  const hasInsights = (weeklySummaries?.length ?? 0) > 0;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <Logo />
        <div className="flex items-center gap-4">
          <nav className="flex items-center gap-4">
            <Link
              href="/today"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.today}
            </Link>
            <Link
              href="/entries"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.nav.entries}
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

      <main className="flex-1 px-6 py-8 sm:px-10">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-8">
          <h1 className="text-xl font-medium tracking-tight text-foreground">
            {t.insights.title}
          </h1>

          {!hasInsights ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <p className="text-sm text-foreground">
                {t.insights.recordedDays} {entryCount ?? 0}{" "}
                {t.insights.recordedDaysUnit}
              </p>
              <p className="max-w-xs text-sm text-muted-foreground">
                {t.insights.progressHint}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {weeklySummaries!.map((week) => (
                <div
                  key={week.week_start_date}
                  className="flex flex-col gap-2 rounded-lg border border-border px-4 py-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-foreground">
                      {formatEntryDate(week.week_start_date, locale)}{" "}
                      {t.insights.weekSuffix}
                    </span>
                    {week.avg_mood_score !== null && (
                      <span className="text-xs text-muted-foreground">
                        {t.insights.avgMood} {week.avg_mood_score.toFixed(1)}
                      </span>
                    )}
                  </div>
                  {week.status === "completed" ? (
                    <p className="text-sm leading-relaxed text-foreground">
                      {week.summary}
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {t.insights.weekFailed}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {t.insights.basedOn} {week.entry_count}{" "}
                    {t.insights.basedOnUnit}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}