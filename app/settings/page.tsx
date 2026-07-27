import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { DangerZone } from "@/components/settings/danger-zone";

import { signOut } from "./actions";

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ message?: string }>;
}) {
  const { message } = await searchParams;

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-6 py-6 sm:px-10">
        <Logo />
      </header>

      <main className="flex-1 px-6 py-8 sm:px-10">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-10">
          <h1 className="text-xl font-medium tracking-tight text-foreground">
            设置
          </h1>

          {message && (
            <p className="rounded-lg bg-muted px-4 py-3 text-sm text-foreground">
              {decodeURIComponent(message)}
            </p>
          )}

          <section className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">账号</p>
            <p className="text-sm text-foreground">{user.email}</p>
          </section>

          <section>
            <form action={signOut}>
              <Button type="submit" variant="outline">
                退出登录
              </Button>
            </form>
          </section>

          <section className="flex flex-col gap-3 border-t border-border pt-8">
            <p className="text-sm font-medium text-foreground">危险操作</p>
            <p className="text-sm text-muted-foreground">
              清空后，你所有的历史记录和 AI 整理结果都会被永久删除，且无法恢复。
            </p>
            <DangerZone />
          </section>
        </div>
      </main>
    </div>
  );
}