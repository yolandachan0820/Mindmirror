import Link from "next/link";

import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export default async function PrivacyPage() {
  const { locale, t } = await getDictionary();

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <Logo />
        <LanguageSwitcher locale={locale} />
      </header>

      <main className="flex-1 px-6 py-8 sm:px-10">
        <div className="mx-auto flex w-full max-w-lg flex-col gap-10 pb-16">
          <h1 className="text-xl font-medium tracking-tight text-foreground">
            {t.privacy.title}
          </h1>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              {t.privacy.s1Title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.privacy.s1Body}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              {t.privacy.s2Title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.privacy.s2Body}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              {t.privacy.s3Title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.privacy.s3Body}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              {t.privacy.s4Title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.privacy.s4Body}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              {t.privacy.s5Title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.privacy.s5BodyPrefix}{" "}
              <Link
                href="/settings"
                className="text-foreground underline underline-offset-4"
              >
                {t.privacy.s5BodyLink}
              </Link>{" "}
              {t.privacy.s5BodySuffix}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <h2 className="text-base font-medium text-foreground">
              {t.privacy.s6Title}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.privacy.s6Body}
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}