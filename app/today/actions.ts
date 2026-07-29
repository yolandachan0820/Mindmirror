"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";
import { analyzeEntry } from "@/lib/ai/analyze-entry";

function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayDateString() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export async function submitTodayEntry(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("请先登录");
  }

  const content = (formData.get("content") as string)?.trim();
  const moodScoreRaw = formData.get("mood_score") as string | null;
  const moodScore = moodScoreRaw ? Number(moodScoreRaw) : null;

  if (!content) {
    throw new Error("记录内容不能为空");
  }

  const entryDate = getTodayDateString();

  // 1. 存入今天的原始记录
  const { data: entry, error: entryError } = await supabase
    .from("entries")
    .insert({
      user_id: user.id,
      entry_date: entryDate,
      content,
      mood_score: moodScore,
    })
    .select()
    .single();

  if (entryError || !entry) {
    throw new Error(entryError?.message ?? "保存记录失败，请重试");
  }

  // 2. 调用 AI 生成当日整理，即使 AI 失败也不影响原始记录已经保存
  try {
    const analysis = await analyzeEntry(content);

    await supabase.from("entry_analyses").insert({
      entry_id: entry.id,
      summary: analysis.summary,
      emotion_keywords: analysis.emotionKeywords,
      encouragement: analysis.encouragement,
      status: "completed",
      model_version: "gemini-flash-latest",
    });
  } catch (aiError) {
    console.error("AI 整理失败:", aiError);
    await supabase.from("entry_analyses").insert({
      entry_id: entry.id,
      status: "failed",
      model_version: "gemini-flash-latest",
    });
  }

  // 3. 更新连续打卡天数
  const { data: streak } = await supabase
    .from("user_streaks")
    .select("*")
    .eq("user_id", user.id)
    .single();

  const isConsecutive = streak?.last_entry_date === getYesterdayDateString();
  const newCurrentStreak = isConsecutive ? (streak?.current_streak ?? 0) + 1 : 1;
  const newLongestStreak = Math.max(newCurrentStreak, streak?.longest_streak ?? 0);

  await supabase
    .from("user_streaks")
    .update({
      current_streak: newCurrentStreak,
      longest_streak: newLongestStreak,
      total_entries: (streak?.total_entries ?? 0) + 1,
      last_entry_date: entryDate,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", user.id);

  revalidatePath("/today");
}