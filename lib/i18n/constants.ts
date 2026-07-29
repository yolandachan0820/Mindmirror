// 单独放在这里，是因为这个常量需要同时被"服务器端专属代码"（get-dictionary.ts）
// 和"浏览器端代码"（language-switcher.tsx）引用，
// 不能放进 get-dictionary.ts，否则浏览器端会连带引入不该引入的服务器端功能。
export const LOCALE_COOKIE = "locale";