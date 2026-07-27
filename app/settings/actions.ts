"use server";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function clearAllData() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // entry_analyses 通过外键的 on delete cascade 设置，
  // 删除 entries 时会自动一并删除对应的 AI 整理结果，不用单独处理
  await supabase.from("entries").delete().eq("user_id", user.id);

  await supabase
    .from("user_streaks")
    .update({
      current_streak: 0,
      longest_streak: 0,
      total_entries: 0,
      last_entry_date: null,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", user.id);

  redirect(`/settings?message=${encodeURIComponent("已清空所有记录")}`);
}