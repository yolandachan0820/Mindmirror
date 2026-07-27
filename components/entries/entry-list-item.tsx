import Link from "next/link";

import { formatEntryDate } from "@/lib/date";

interface EntryListItemProps {
  entryDate: string;
  content: string;
  moodScore: number | null;
  summary: string | null;
}

export function EntryListItem({
  entryDate,
  content,
  moodScore,
  summary,
}: EntryListItemProps) {
  // 有 AI 摘要就优先展示摘要，没有的话退回展示原文
  const preview = summary ?? content;

  return (
    <Link
      href={`/entries/${entryDate}`}
      className="flex flex-col gap-1.5 rounded-lg border border-border px-4 py-3 transition-colors hover:bg-muted"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">
          {formatEntryDate(entryDate)}
        </span>
        {moodScore && (
          <span className="text-xs tracking-widest text-muted-foreground">
            {"●".repeat(moodScore)}
            {"○".repeat(5 - moodScore)}
          </span>
        )}
      </div>
      <p className="line-clamp-2 text-sm text-muted-foreground">{preview}</p>
    </Link>
  );
}