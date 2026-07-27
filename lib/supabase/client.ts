import { createBrowserClient } from "@supabase/ssr";
 
/**
 * 在"客户端组件"（浏览器里运行的代码，文件顶部带 "use client"）中使用。
 * 例如：用户点击按钮提交今日记录时。
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
 
