import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/language-switcher";
import { DangerZone } from "@/components/settings/danger-zone";
import { getDictionary } from "@/lib/i18n/get-dictionary";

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

  const { locale, t } = await getDictionary();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <Logo />
        <LanguageSwitcher locale={locale} />
      </header>

      <main className="flex-1 px-6 py-8 sm:px-10">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-10">
          <h1 className="text-xl font-medium tracking-tight text-foreground">
            {t.settings.title}
          </h1>

          {message && (
            <p className="rounded-lg bg-muted px-4 py-3 text-sm text-foreground">
              {decodeURIComponent(message)}
            </p>
          )}

          <section className="flex flex-col gap-3">
            <p className="text-sm text-muted-foreground">{t.settings.account}</p>
            <p className="text-sm text-foreground">{user.email}</p>
          </section>

          <section>
            <form action={signOut}>
              <Button type="submit" variant="outline">
                {t.settings.signOut}
              </Button>
            </form>
          </section>

          <section className="flex flex-col gap-3 border-t border-border pt-8">
            <p className="text-sm font-medium text-foreground">
              {t.settings.dangerTitle}
            </p>
            <p className="text-sm text-muted-foreground">
              {t.settings.dangerDescription}
            </p>
            <DangerZone t={t.settings} />
          </section>
        </div>
      </main>
    </div>
  );
}