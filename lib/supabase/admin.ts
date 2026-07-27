import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * 拥有最高权限的 Supabase 客户端，会绕过所有 RLS 权限规则。
 * 只能在服务器端、受信任的后台任务（比如每周定时汇总）里使用，
 * 绝对不能出现在任何会暴露给浏览器的代码里（不带 "use client" 的文件之外都不行）。
 */
export function createAdminClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}