"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import { submitTodayEntry } from "@/app/today/actions";

const MOOD_OPTIONS = [
  { value: 1, label: "很低落" },
  { value: 2, label: "偏低" },
  { value: 3, label: "一般" },
  { value: 4, label: "还不错" },
  { value: 5, label: "很好" },
];

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? "AI 正在帮你整理…" : "完成今天的记录"}
    </Button>
  );
}

export function TodayForm() {
  return (
    <form action={submitTodayEntry} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="content">今天发生了什么，感觉怎么样？</Label>
        <textarea
          id="content"
          name="content"
          required
          rows={6}
          placeholder="写点什么……不用完整，想到什么写什么就好"
          className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label>今天整体感觉如何？（可选）</Label>
        <div className="flex gap-2">
          {MOOD_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex-1 cursor-pointer rounded-lg border border-border px-2 py-2 text-center text-xs text-muted-foreground transition-colors has-[:checked]:border-foreground has-[:checked]:text-foreground"
            >
              <input
                type="radio"
                name="mood_score"
                value={option.value}
                className="sr-only"
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>

      <SubmitButton />
    </form>
  );
}