import Link from "next/link";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/logo";
import { formatEntryDate } from "@/lib/date";

export default async function InsightsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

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
        <nav className="flex items-center gap-4">
          <Link
            href="/today"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            今天
          </Link>
          <Link
            href="/entries"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            我的记录
          </Link>
          <Link
            href="/settings"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            设置
          </Link>
        </nav>
      </header>

      <main className="flex-1 px-6 py-8 sm:px-10">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-8">
          <h1 className="text-xl font-medium tracking-tight text-foreground">
            洞察
          </h1>

          {!hasInsights ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <p className="text-sm text-foreground">
                已记录 {entryCount ?? 0} 天
              </p>
              <p className="max-w-xs text-sm text-muted-foreground">
                每周会自动生成一次情绪回顾，继续记录，很快就能看到你的第一份洞察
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
                      {formatEntryDate(week.week_start_date)} 那一周
                    </span>
                    {week.avg_mood_score !== null && (
                      <span className="text-xs text-muted-foreground">
                        平均心情 {week.avg_mood_score.toFixed(1)}
                      </span>
                    )}
                  </div>
                  {week.status === "completed" ? (
                    <p className="text-sm leading-relaxed text-foreground">
                      {week.summary}
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      这一周的整理暂时没有生成成功
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    基于 {week.entry_count} 天的记录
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