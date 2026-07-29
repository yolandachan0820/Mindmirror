import type { Locale } from "./i18n/dictionary";

const WEEKDAYS_ZH = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
const WEEKDAYS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS_EN = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * 把 "2026-07-27" 这种日期字符串，转成更适合阅读的格式。
 * 中文："7月27日 周一"；英文："Jul 27, Mon"
 */
export function formatEntryDate(dateStr: string, locale: Locale = "zh"): string {
  const date = new Date(`${dateStr}T00:00:00`);

  if (locale === "en") {
    const month = MONTHS_EN[date.getMonth()];
    const day = date.getDate();
    const weekday = WEEKDAYS_EN[date.getDay()];
    return `${month} ${day}, ${weekday}`;
  }

  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekday = WEEKDAYS_ZH[date.getDay()];
  return `${month}月${day}日 ${weekday}`;
}