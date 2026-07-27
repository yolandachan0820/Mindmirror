interface StreakIndicatorProps {
  /** 当前连续记录天数，0 表示用户还没有开始 */
  currentStreak: number;
}
 
/**
 * 展示连续记录天数。
 * 用一个小圆点代替图标，避免"火焰 emoji"式的游戏化视觉噪音，
 * 强调色只出现在这一个点上。
 */
export function StreakIndicator({ currentStreak }: StreakIndicatorProps) {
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
          已连续记录{" "}
          <span className="font-medium text-foreground">{currentStreak}</span>{" "}
          天
        </span>
      ) : (
        <span>还没有记录，今天开始第一次吧</span>
      )}
    </div>
  );
}
 
