import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { formatEntryDate } from "@/lib/date";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function EntryDetailPage({
  params,
}: {
  params: Promise<{ date: string }>;
}) {
  const { date } = await params;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { locale, t } = await getDictionary();

  const { data: entry } = await supabase
    .from("entries")
    .select("id, content, mood_score, entry_date")
    .eq("user_id", user.id)
    .eq("entry_date", date)
    .maybeSingle();

  if (!entry) {
    notFound();
  }

  const { data: analysis } = await supabase
    .from("entry_analyses")
    .select("summary, emotion_keywords, encouragement, status")
    .eq("entry_id", entry.id)
    .maybeSingle();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <Logo />
        <div className="flex items-center gap-4">
          <Link
            href="/entries"
            className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t.entryDetail.back}
          </Link>
          <LanguageSwitcher locale={locale} />
        </div>
      </header>

      <main className="flex-1 px-6 py-8 sm:px-10">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-8">
          <h1 className="text-xl font-medium tracking-tight text-foreground">
            {formatEntryDate(entry.entry_date, locale)}
          </h1>

          <div>
            <p className="mb-2 text-sm text-muted-foreground">
              {t.entryDetail.writtenContent}
            </p>
            <p className="whitespace-pre-wrap rounded-lg bg-muted px-4 py-3 text-sm text-foreground">
              {entry.content}
            </p>
          </div>

          {analysis?.status === "completed" && (
            <div>
              <p className="mb-2 text-sm text-muted-foreground">
                {t.entryDetail.aiSummary}
              </p>
              <p className="mb-3 text-base leading-relaxed text-foreground">
                {analysis.summary}
              </p>
              {analysis.emotion_keywords &&
                analysis.emotion_keywords.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {analysis.emotion_keywords.map((keyword: string) => (
                      <span
                        key={keyword}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                )}
              {analysis.encouragement && (
                <p className="mt-4 border-l-2 border-accent/40 pl-3 text-sm leading-relaxed text-foreground/80">
                  {analysis.encouragement}
                </p>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}