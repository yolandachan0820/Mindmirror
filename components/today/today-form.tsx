"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import { submitTodayEntry } from "@/app/today/actions";

interface TodayFormProps {
  t: {
    prompt: string;
    placeholder: string;
    moodPrompt: string;
    moodOptions: readonly string[];
    submitting: string;
    submit: string;
  };
}

function SubmitButton({
  pendingLabel,
  label,
}: {
  pendingLabel: string;
  label: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      {pending ? pendingLabel : label}
    </Button>
  );
}

export function TodayForm({ t }: TodayFormProps) {
  return (
    <form action={submitTodayEntry} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Label htmlFor="content">{t.prompt}</Label>
        <textarea
          id="content"
          name="content"
          required
          rows={6}
          placeholder={t.placeholder}
          className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label>{t.moodPrompt}</Label>
        <div className="flex gap-2">
          {t.moodOptions.map((label, index) => {
            const value = index + 1;
            return (
              <label
                key={value}
                className="flex-1 cursor-pointer rounded-lg border border-border px-2 py-2 text-center text-xs text-muted-foreground transition-colors has-[:checked]:border-foreground has-[:checked]:text-foreground"
              >
                <input
                  type="radio"
                  name="mood_score"
                  value={value}
                  className="sr-only"
                />
                {label}
              </label>
            );
          })}
        </div>
      </div>

      <SubmitButton pendingLabel={t.submitting} label={t.submit} />
    </form>
  );
}