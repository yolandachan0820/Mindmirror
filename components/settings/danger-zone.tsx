"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/ui/button";
import { clearAllData } from "@/app/settings/actions";

interface DangerZoneProps {
  t: {
    dangerConfirm: string;
    clearButton: string;
    clearing: string;
  };
}

function ClearButton({
  label,
  pendingLabel,
}: {
  label: string;
  pendingLabel: string;
}) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" variant="outline" disabled={pending}>
      {pending ? pendingLabel : label}
    </Button>
  );
}

export function DangerZone({ t }: DangerZoneProps) {
  return (
    <form
      action={clearAllData}
      onSubmit={(event) => {
        const confirmed = window.confirm(t.dangerConfirm);
        if (!confirmed) {
          event.preventDefault();
        }
      }}
    >
      <ClearButton label={t.clearButton} pendingLabel={t.clearing} />
    </form>
  );
}