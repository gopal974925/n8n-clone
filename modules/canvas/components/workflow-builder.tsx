"use client";

import { useCallback, useState } from "react";
import {
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import { Canvas } from "@/modules/canvas/components/canvas";
import { CanvasEmptyState } from "@/modules/canvas/components/canvas-empty-state";
import { CanvasToolbar } from "@/modules/canvas/components/canvas-toolbar";
import { NodeConfigPanel } from "@/modules/canvas/components/node-config-panel";
import { NodePickerSheet } from "@/modules/canvas/components/node-picker-sheet";
import { SaveIndicator } from "@/modules/canvas/components/save-indicator";
import { useAutosave } from "@/modules/canvas/hooks/use-autosave";
import { useExecutionRealtime } from "@/modules/canvas/hooks/use-execution-realtime";
import { createWorkflowNode } from "@/modules/canvas/lib/create-node";
import { parseWorkflowGraph } from "@/modules/canvas/lib/parse-graph";
import type {
  WorkflowEdge,
  WorkflowNode,
  WorkflowNodeData,
} from "@/modules/canvas/lib/types";

type WorkflowBuilderProps = {
  workflowId: string;
  initialNodes: unknown;
  initialEdges: unknown;
};

function WorkflowBuilderInner({
  workflowId,
  initialNodes,
  initialEdges,
}: WorkflowBuilderProps) {
  const graph = parseWorkflowGraph(initialNodes, initialEdges);
  const [nodes, setNodes, onNodesChange] =
    useNodesState<WorkflowNode>(graph.nodes);
  const [edges, setEdges, onEdgesChange] =
    useEdgesState<WorkflowEdge>(graph.edges);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [executionId, setExecutionId] = useState<string | null>(null);
  const saveStatus = useAutosave(workflowId, nodes, edges);

  useExecutionRealtime(executionId, workflowId, setNodes);

  const selectedNode =
    nodes.find((node) => node.id === selectedNodeId) ?? null;

  const addNode = useCallback(
    (nodeType: string) => {
      const offset = nodes.length * 40;
      const node = createWorkflowNode(nodeType, {
        x: 120 + offset,
        y: 120 + offset,
      });
      setNodes((current) => current.concat(node));
      setSelectedNodeId(node.id);
    },
    [nodes.length, setNodes],
  );

  const updateNode = useCallback(
    (nodeId: string, updates: Partial<WorkflowNodeData>) => {
      setNodes((current) =>
        current.map((node) =>
          node.id === nodeId
            ? { ...node, data: { ...node.data, ...updates } }
            : node,
        ),
      );
    },
    [setNodes],
  );

  return (
    <div className="relative flex h-full min-h-0">
      <div className="relative min-w-0 flex-1">
        <Canvas
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          setNodes={setNodes}
          setEdges={setEdges}
          onSelectionChange={setSelectedNodeId}
        />
        {nodes.length === 0 && (
          <CanvasEmptyState
            onOpenPicker={() => setPickerOpen(true)}
            onAddNode={addNode}
          />
        )}
        <CanvasToolbar
          workflowId={workflowId}
          onOpenPicker={() => setPickerOpen(true)}
          onExecutionStart={setExecutionId}
        />
        <SaveIndicator
          status={saveStatus}
          className="absolute right-4 bottom-4 z-20 rounded-md border bg-background px-2 py-1"
        />
      </div>

      {selectedNode && (
        <aside className="w-[320px] shrink-0 border-l bg-background">
          <NodeConfigPanel
            workflowId={workflowId}
            selectedNode={selectedNode}
            nodes={nodes}
            edges={edges}
            onUpdateNode={updateNode}
            onClose={() => setSelectedNodeId(null)}
          />
        </aside>
      )}

      <NodePickerSheet
        open={pickerOpen}
        onOpenChange={setPickerOpen}
        onAddNode={addNode}
      />
    </div>
  );
}

export function WorkflowBuilder(props: WorkflowBuilderProps) {
  return (
    <ReactFlowProvider>
      <WorkflowBuilderInner {...props} />
    </ReactFlowProvider>
  );
}