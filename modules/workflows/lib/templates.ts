export type WorkflowTemplate = {
  id: string;
  name: string;
  description: string;
  envKeys: string[];
};

export const WORKFLOW_TEMPLATES: WorkflowTemplate[] = [
  {
    id: "blank-automation",
    name: "Blank automation",
    description: "Start with an empty workflow canvas.",
    envKeys: [],
  },
  {
    id: "scheduled-summary",
    name: "Scheduled summary",
    description: "Create a workflow that runs on a schedule.",
    envKeys: ["OPENAI_API_KEY"],
  },
  {
    id: "webhook-router",
    name: "Webhook router",
    description: "Create a workflow that receives and routes webhook data.",
    envKeys: ["WEBHOOK_SECRET"],
  },
];
