interface TodayResultProps {
  entry: {
    content: string;
    mood_score: number | null;
  };
  analysis: {
    summary: string | null;
    emotion_keywords: string[] | null;
    encouragement: string | null;
    status: string;
  } | null;
  t: {
    writtenContent: string;
    aiSummary: string;
    aiFailed: string;
    alreadyDone: string;
  };
}

export function TodayResult({ entry, analysis, t }: TodayResultProps) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="mb-2 text-sm text-muted-foreground">{t.writtenContent}</p>
        <p className="whitespace-pre-wrap rounded-lg bg-muted px-4 py-3 text-sm text-foreground">
          {entry.content}
        </p>
      </div>

      {analysis?.status === "completed" ? (
        <div>
          <p className="mb-2 text-sm text-muted-foreground">{t.aiSummary}</p>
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

          {analysis.encouragement && (
            <p className="mt-4 border-l-2 border-accent/40 pl-3 text-sm leading-relaxed text-foreground/80">
              {analysis.encouragement}
            </p>
          )}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">{t.aiFailed}</p>
      )}

      <p className="text-center text-sm text-muted-foreground">{t.alreadyDone}</p>
    </div>
  );
}