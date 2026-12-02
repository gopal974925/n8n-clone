"use client";

import { useEffect, useState } from "react";
import { getWorkflowExecutionSnapshot } from "@/modules/workflows/actions";
import type { WorkflowNode } from "@/modules/canvas/lib/types";

export function useExecutionRealtime(
  executionId: string | null,
  workflowId: string,
  setNodes: React.Dispatch<React.SetStateAction<WorkflowNode[]>>,
) {
  const [connectionStatus, setConnectionStatus] = useState<
    "connected" | "disconnected"
  >(executionId ? "connected" : "disconnected");

  useEffect(() => {
    if (!executionId) {
      return;
    }

    let cancelled = false;

    async function poll() {
      try {
        const snapshot = await getWorkflowExecutionSnapshot(workflowId);
        if (cancelled || !snapshot || snapshot.executionId !== executionId) return;

        setNodes((current) =>
          current.map((node) => {
            const step = snapshot.steps.find((item) => item.nodeId === node.id);
            if (!step) return node;
            return {
              ...node,
              data: {
                ...node.data,
                status: step.status,
                errorMessage: step.error,
              },
            };
          }),
        );
        setConnectionStatus("connected");
      } catch {
        setConnectionStatus("disconnected");
      }
    }

    void poll();
    const interval = window.setInterval(poll, 1000);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [executionId, workflowId, setNodes]);

  return connectionStatus;
}
