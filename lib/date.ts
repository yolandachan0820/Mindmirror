const WEEKDAYS = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];

/**
 * 把 "2026-07-27" 这种日期字符串，转成 "7月27日 周一" 这种更适合阅读的格式。
 */
export function formatEntryDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00`);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = WEEKDAYS[date.getDay()];
  return `${month}月${day}日 ${weekday}`;
}