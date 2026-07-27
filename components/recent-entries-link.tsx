import Link from "next/link";
import { ArrowRight } from "lucide-react";
 
interface RecentEntriesLinkProps {
  /** 用户是否已有至少一条历史记录 */
  hasEntries: boolean;
}
 
export function RecentEntriesLink({ hasEntries }: RecentEntriesLinkProps) {
  // 没有记录时不展示这个入口，避免用户点进去看到一片空白
  if (!hasEntries) return null;
 
  return (
    <Link
      href="/entries"
      className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      查看最近的记录
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
 
