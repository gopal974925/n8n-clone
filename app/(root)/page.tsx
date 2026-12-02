import { Suspense } from "react";
import { NewWorkflowButton } from "@/modules/workflows/components/new-workflow-button";
import { WorkflowList } from "@/modules/workflows/components/workflow-list";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Workflows</h2>
          <p className="text-sm text-muted-foreground">Build and manage automations.</p>
        </div>
        <NewWorkflowButton />


      </div>
      <Suspense
        fallback={
          <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
            Loading workflows…
          </div>
        }
      >
        <WorkflowList />
      </Suspense>
    </div>
  );
}
