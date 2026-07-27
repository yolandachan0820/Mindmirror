interface TodayResultProps {
  entry: {
    content: string;
    mood_score: number | null;
  };
  analysis: {
    summary: string | null;
    emotion_keywords: string[] | null;
    status: string;
  } | null;
}

export function TodayResult({ entry, analysis }: TodayResultProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-sm text-muted-foreground">今天写的内容</p>
        <p className="whitespace-pre-wrap rounded-lg bg-muted px-4 py-3 text-sm text-foreground">
          {entry.content}
        </p>
      </div>

      {analysis?.status === "completed" ? (
        <div>
          <p className="mb-2 text-sm text-muted-foreground">AI 的整理</p>
          <p className="mb-3 text-base leading-relaxed text-foreground">
            {analysis.summary}
          </p>
          {analysis.emotion_keywords && analysis.emotion_keywords.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {analysis.emotion_keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                >
                  {keyword}
                </span>
              ))}
            </div>
          )}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">
          AI 整理暂时没有生成成功，不影响你今天的记录已经保存。
        </p>
      )}

      <p className="text-center text-sm text-muted-foreground">
        今天已经记录过了，明天再来吧
      </p>
    </div>
  );
}