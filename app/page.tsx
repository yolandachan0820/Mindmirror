import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { StreakIndicator } from "@/components/streak-indicator";
import { RecentEntriesLink } from "@/components/recent-entries-link";
import { createClient } from "@/lib/supabase/server";

async function getHomeData() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 没登录时，展示初始状态即可，首页本身不强制要求登录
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

  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-6 py-6 sm:px-10">
        <Logo />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="flex max-w-md flex-col items-center gap-8 animate-fade-in">
          <p className="text-balance text-2xl font-medium leading-snug tracking-tight text-foreground sm:text-3xl">
            记录一分钟，
            <br />
            看见更长的自己。
          </p>

          <Button asChild size="lg">
            <Link href="/today">开始今天的记录</Link>
          </Button>

          <div className="flex flex-col items-center gap-4">
            <StreakIndicator currentStreak={currentStreak} />
            <RecentEntriesLink hasEntries={hasEntries} />
          </div>
        </div>
      </main>

      <footer className="px-6 py-6 text-center sm:px-10">
        <Link
          href="/privacy"
          className="text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          隐私与数据说明
        </Link>
      </footer>
    </div>
  );
}