import { cookies } from "next/headers";

import { dictionary, type Locale } from "./dictionary";
import { LOCALE_COOKIE } from "./constants";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get(LOCALE_COOKIE)?.value;
  return value === "en" ? "en" : "zh";
}

/**
 * 服务端组件里用这个函数，一次性拿到当前语言和对应的文案词典。
 * 用法：const { locale, t } = await getDictionary();
 */
export async function getDictionary() {
  const locale = await getLocale();
  return { locale, t: dictionary[locale] };
}