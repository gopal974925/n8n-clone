"use client";

import { useState, useTransition } from "react";
import { createWorkflowFromTemplate } from "@/modules/workflows/actions";
import { WORKFLOW_TEMPLATES } from "@/modules/workflows/lib/templates";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";

export function TemplateGallery() {
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleUseTemplate(templateId: string) {
    setLoadingId(templateId);
    startTransition(async () => {
      await createWorkflowFromTemplate(templateId);
      setLoadingId(null);
    });
  }

  return (
    <section className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold tracking-tight">Start from a template</h3>
        <p className="text-sm text-muted-foreground">
          Pre-built workflows — set your <code className="text-xs">.env</code> keys, fill
          placeholders like chat ID, then run.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {WORKFLOW_TEMPLATES.map((template) => {
          const loading = isPending && loadingId === template.id;

          return (
            <Card key={template.id} size="sm">
              <CardHeader>
                <CardTitle className="text-base">{template.name}</CardTitle>
                <CardDescription>{template.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1.5">
                  {template.envKeys.map((key) => (
                    <Badge key={key} variant="secondary" className="font-mono text-[10px]">
                      {key}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  size="sm"
                  className="w-full"
                  disabled={isPending}
                  onClick={() => handleUseTemplate(template.id)}
                >
                  {loading ? <Spinner /> : "Use template"}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
