import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * 每次页面请求经过时，检查并刷新用户的登录状态。
 * 这是 Supabase 官方推荐的做法，避免 session 过期后用户被莫名登出。
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // 必须调用 getUser()，它会顺带刷新即将过期的登录凭证
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 不需要登录就能访问的页面
  const publicPaths = ["/", "/login", "/signup", "/privacy"];
  const isPublicPath = publicPaths.includes(request.nextUrl.pathname);

  // API 路由（如 /api/cron/...）和邮箱验证回调页有自己的处理逻辑，不走网页登录跳转这一套
  const isApiPath = request.nextUrl.pathname.startsWith("/api/");
  const isAuthPath = request.nextUrl.pathname.startsWith("/auth/");

  // 未登录用户访问受保护页面（如 /today、/entries）时，跳转去登录页
  if (!user && !isPublicPath && !isApiPath && !isAuthPath) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}