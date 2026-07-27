import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
 
/**
 * 在"服务端组件"（页面文件里没有 "use client" 的部分）中使用。
 * 例如：首页 getHomeData() 未来要改成真实查询时，会用这个。
 */
export async function createClient() {
  const cookieStore = await cookies();
 
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // 在某些场景（比如从 Server Component 直接调用）无法设置 cookie，
            // 只要中间件（middleware.ts）负责刷新会话，这里可以安全忽略。
          }
        },
      },
    }
  );
}
 
