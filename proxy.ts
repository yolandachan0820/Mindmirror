import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";
 
export async function proxy (request: NextRequest) {
  return await updateSession(request);
}
 
export const config = {
  matcher: [
    /*
     * 除了以下几类静态资源外，其他所有请求都会经过这个中间件：
     * - _next/static, _next/image（Next.js 内部静态文件）
     * - favicon.ico
     * - 常见图片格式后缀的文件
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
 
