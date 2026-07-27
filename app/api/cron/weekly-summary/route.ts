import { NextRequest, NextResponse } from "next/server";

import { createAdminClient } from "@/lib/supabase/admin";
import { analyzeWeek } from "@/lib/ai/analyze-week";

/**
 * 验证这个请求确实来自 Vercel Cron（通过密钥比对），
 * 同时也允许你自己手动在浏览器地址栏加上 ?secret=xxx 来测试触发。
 */
function isAuthorized(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;

  const authHeader = request.headers.get("authorization");
  if (authHeader === `Bearer ${secret}`) return true;

  const url = new URL(request.url);
  return url.searchParams.get("secret") === secret;
}

/** 计算"上一周"的起止日期，周一到周日 */
function getLastWeekRange() {
  const now = new Date();
  const day = now.getUTCDay(); // 0 = 周日

  const lastSunday = new Date(now);
  lastSunday.setUTCDate(now.getUTCDate() - day);

  const lastMonday = new Date(lastSunday);
  lastMonday.setUTCDate(lastSunday.getUTCDate() - 6);

  const format = (d: Date) => d.toISOString().slice(0, 10);

  return { weekStart: format(lastMonday), weekEnd: format(lastSunday) };
}

export async function GET(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const supabase = createAdminClient();
  const { weekStart, weekEnd } = getLastWeekRange();

  const { data: entries, error } = await supabase
    .from("entries")
    .select("user_id, entry_date, content, mood_score")
    .gte("entry_date", weekStart)
    .lte("entry_date", weekEnd);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  // 按用户分组
  const entriesByUser = new Map<string, typeof entries>();
  for (const entry of entries ?? []) {
    const list = entriesByUser.get(entry.user_id) ?? [];
    list.push(entry);
    entriesByUser.set(entry.user_id, list);
  }

  let processed = 0;

  for (const [userId, userEntries] of entriesByUser) {
    // 这一周已经生成过总结就跳过，避免重复生成
    const { data: existing } = await supabase
      .from("weekly_summaries")
      .select("id")
      .eq("user_id", userId)
      .eq("week_start_date", weekStart)
      .maybeSingle();

    if (existing) continue;

    const moodScores = userEntries
      .map((e) => e.mood_score)
      .filter((score): score is number => score !== null);
    const avgMood =
      moodScores.length > 0
        ? moodScores.reduce((sum, s) => sum + s, 0) / moodScores.length
        : null;

    let summary = "";
    let status: "completed" | "failed" = "completed";

    try {
      summary = await analyzeWeek(
        userEntries.map((e) => ({ date: e.entry_date, content: e.content }))
      );
    } catch {
      status = "failed";
    }

    await supabase.from("weekly_summaries").insert({
      user_id: userId,
      week_start_date: weekStart,
      entry_count: userEntries.length,
      summary,
      avg_mood_score: avgMood,
      status,
    });

    processed++;
  }

  return NextResponse.json({ ok: true, weekStart, weekEnd, processed });
}