"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { ArrowLeft01Icon, PencilEdit01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { toggleActive } from "@/modules/workflows/actions";
import { RenameWorkflowDialog } from "@/modules/workflows/components/rename-workflow-dialog";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

type WorkflowEditorHeaderProps = {
  workflow: {
    id: string;
    name: string;
    active: boolean;
  };
};

export function WorkflowEditorHeader({ workflow }: WorkflowEditorHeaderProps) {
  const [renameOpen, setRenameOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleToggleActive(checked: boolean) {
    startTransition(async () => {
      await toggleActive(workflow.id, checked);
    });
  }

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2">
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "ghost", size: "icon-sm" }))}
          >
            <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} />
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h2 className="truncate text-base font-semibold">{workflow.name}</h2>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => setRenameOpen(true)}
              >
                <HugeiconsIcon icon={PencilEdit01Icon} strokeWidth={2} />
              </Button>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Badge variant={workflow.active ? "default" : "secondary"}>
            {workflow.active ? "Active" : "Inactive"}
          </Badge>
          <Switch
            checked={workflow.active}
            disabled={isPending}
            onCheckedChange={handleToggleActive}
          />
        </div>
      </div>

      <RenameWorkflowDialog
        workflowId={workflow.id}
        currentName={workflow.name}
        open={renameOpen}
        onOpenChange={setRenameOpen}
      />
    </>
  );
}
