import Link from "next/link";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { EntryListItem } from "@/components/entries/entry-list-item";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function EntriesPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { locale, t } = await getDictionary();

  const { data: entries } = await supabase
    .from("entries")
    .select("id, entry_date, content, mood_score")
    .eq("user_id", user.id)
    .order("entry_date", { ascending: false });

  const entryIds = entries?.map((e) => e.id) ?? [];

  const { data: analyses } = entryIds.length
    ? await supabase
        .from("entry_analyses")
        .select("entry_id, summary, status")
        .in("entry_id", entryIds)
    : { data: [] as { entry_id: string; summary: string | null; status: string }[] };

  const analysisByEntryId = new Map(
    (analyses ?? []).map((a) => [a.entry_id, a])
  );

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

      <main className="flex-1 px-6 py-8 sm:px-10">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-8">
          <h1 className="text-xl font-medium tracking-tight text-foreground">
            {t.entries.title}
          </h1>

          {!entries || entries.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <p className="text-sm text-muted-foreground">{t.entries.empty}</p>
              <Link
                href="/today"
                className="text-sm font-medium text-foreground underline underline-offset-4"
              >
                {t.entries.writFirst}
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {entries.map((entry) => (
                <EntryListItem
                  key={entry.id}
                  entryDate={entry.entry_date}
                  content={entry.content}
                  moodScore={entry.mood_score}
                  summary={analysisByEntryId.get(entry.id)?.summary ?? null}
                  locale={locale}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}