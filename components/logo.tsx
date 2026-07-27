import Link from "next/link";
 
import { cn } from "@/lib/utils";
 
interface LogoProps {
  className?: string;
}
 
/**
 * MindMirror 的品牌标识。
 * 用两个同心圆表达"看见自己的倒影"这一产品隐喻，
 * 刻意做得很轻，不作为视觉重点，只在角落安静存在。
 */
export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/today"
      aria-label="MindMirror 首页"
      className={cn(
        "inline-flex items-center gap-2 text-foreground/90 transition-opacity hover:opacity-70",
        className
      )}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 22 22"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="11"
          cy="11"
          r="9.5"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <circle cx="11" cy="11" r="3.6" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      <span className="text-[15px] font-medium tracking-tight">
        MindMirror
      </span>
    </Link>
  );
}
 
