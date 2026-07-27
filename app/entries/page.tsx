import Link from "next/link";
import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/logo";
import { EntryListItem } from "@/components/entries/entry-list-item";

export default async function EntriesPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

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
        <nav className="flex items-center gap-4">
          <Link
            href="/today"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            今天
          </Link>
          <Link
            href="/insights"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            洞察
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
            我的记录
          </h1>

          {!entries || entries.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <p className="text-sm text-muted-foreground">还没有任何记录</p>
              <Link
                href="/today"
                className="text-sm font-medium text-foreground underline underline-offset-4"
              >
                去写第一篇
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
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}