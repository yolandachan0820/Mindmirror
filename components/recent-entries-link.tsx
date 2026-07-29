import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RecentEntriesLinkProps {
  hasEntries: boolean;
  label: string;
}

export function RecentEntriesLink({ hasEntries, label }: RecentEntriesLinkProps) {
  if (!hasEntries) return null;

  return (
    <Link
      href="/entries"
      className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
    >
      {label}
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}