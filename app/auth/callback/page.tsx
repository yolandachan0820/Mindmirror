"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";

export default function AuthCallbackPage() {
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();

    // Supabase 的浏览器端客户端会自动读取网址里验证成功后带回的登录信息，
    // 一旦识别成功，这里会收到通知
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (session) {
          router.replace("/today");
        }
      }
    );

    // 兜底：防止上面的事件没有及时触发，主动检查一次当前状态
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        router.replace("/today");
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <p className="text-sm text-muted-foreground">正在验证邮箱…</p>
    </div>
  );
}