import Link from "next/link";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getDictionary } from "@/lib/i18n/get-dictionary";

import { signup } from "./actions";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const { locale, t } = await getDictionary();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <Logo />
        <LanguageSwitcher locale={locale} />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <h1 className="mb-8 text-center text-xl font-medium tracking-tight text-foreground">
            {t.signup.title}
          </h1>

          <form action={signup} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">{t.signup.email}</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">{t.signup.password}</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={6}
                required
              />
              <p className="text-xs text-muted-foreground">{t.signup.passwordHint}</p>
            </div>

            {error && (
              <p className="text-sm text-red-600">
                {decodeURIComponent(error)}
              </p>
            )}

            <Button type="submit" size="lg" className="mt-2 w-full">
              {t.signup.submit}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t.signup.haveAccount}{" "}
            <Link
              href="/login"
              className="text-foreground underline underline-offset-4"
            >
              {t.signup.loginLink}
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}