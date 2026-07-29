interface StreakIndicatorProps {
  currentStreak: number;
  t: {
    noStreak: string;
    streak: string;
    streakUnit: string;
  };
}

export function StreakIndicator({ currentStreak, t }: StreakIndicatorProps) {
  const hasStreak = currentStreak > 0;

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5 text-sm text-muted-foreground">
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          hasStreak ? "bg-accent" : "bg-border"
        }`}
      />
      {hasStreak ? (
        <span>
          {t.streak}{" "}
          <span className="font-medium text-foreground">{currentStreak}</span>{" "}
          {t.streakUnit}
        </span>
      ) : (
        <span>{t.noStreak}</span>
      )}
    </div>
  );
}