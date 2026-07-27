"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { clearAllData } from "@/app/settings/actions";

function ClearButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant="outline" disabled={pending}>
      {pending ? "正在清空…" : "清空我的所有记录"}
    </Button>
  );
}

export function DangerZone() {
  return (
    <form
      action={clearAllData}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          "确定要清空所有记录吗？这个操作无法撤销，所有历史记录和 AI 整理结果都会被永久删除。"
        );
        if (!confirmed) {
          event.preventDefault();
        }
      }}
    >
      <ClearButton />
    </form>
  );
}