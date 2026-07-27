import Link from "next/link";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { signup } from "./actions";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-6 py-6 sm:px-10">
        <Logo />
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <h1 className="mb-8 text-center text-xl font-medium tracking-tight text-foreground">
            创建账号
          </h1>

          <form action={signup} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="email">邮箱</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <Label htmlFor="password">密码</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={6}
                required
              />
              <p className="text-xs text-muted-foreground">至少 6 位字符</p>
            </div>

            {error && (
              <p className="text-sm text-red-600">
                {decodeURIComponent(error)}
              </p>
            )}

            <Button type="submit" size="lg" className="mt-2 w-full">
              注册
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            已经有账号了？{" "}
            <Link
              href="/login"
              className="text-foreground underline underline-offset-4"
            >
              去登录
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}