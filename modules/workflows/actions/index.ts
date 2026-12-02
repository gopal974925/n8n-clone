"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import prisma from "@/lib/db";
import { requireAuth } from "@/modules/auth/actions";

export async function getWorkflows() {
  const user = await requireAuth();

  return prisma.workflow.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    include: {
      executions: {
        orderBy: { startedAt: "desc" },
        take: 1,
        select: { status: true, startedAt: true },
      },
    },
  });
}

export async function getWorkflow(id:string) {
    const user=await requireAuth();

    return prisma.workflow.findFirst({
        where:{id,userId:user.id},
    })
    
}

export async function createWorkflow(name="Untitled workflow") {
    const user=await requireAuth();

    const workflow=await prisma.workflow.create({
        data:{name,userId:user.id},
    })
    revalidatePath("/");
    redirect(`/workflows/${workflow.id}`);
}

export async function createWorkflowFromTemplate(templateId:string) {
    const user=await requireAuth();

    const templates: Record<string, { name:string }> = {
        "blank-automation": { name:"Blank automation" },
        "scheduled-summary": { name:"Scheduled summary" },
        "webhook-router": { name:"Webhook router" },
    };
    const template=templates[templateId];

    if (!template) {
        throw new Error("Unknown workflow template");
    }

    const workflow=await prisma.workflow.create({
        data:{
            name:template.name,
            nodes:[],
            edges:[],
            userId:user.id,
        },
    })
    revalidatePath("/");
    redirect(`/workflows/${workflow.id}`);
}


export async function renameWorkflow(id:string,name:string) {
        const user=await requireAuth();


        await prisma.workflow.updateMany({
            where:{id,userId:user.id},
            data:{name:name.trim() ||"Untitled workflow"},
        })
    revalidatePath("/");
    redirect(`/workflows/${id}`);
}


export async function deleteWorkflow(id:string) {
        const user=await requireAuth();


        await prisma.workflow.deleteMany({
            where:{id,userId:user.id},
        })
    revalidatePath("/");
    redirect("/");
}


export async function toggleActive(id:string,active:boolean) {
        const user=await requireAuth();


        await prisma.workflow.updateMany({
            where:{id,userId:user.id},
            data:{active},
        })
    revalidatePath("/");
    revalidatePath(`/workflows/${id}`);
}

export async function saveWorkflowGraph(
  id: string,
  nodes: unknown,
  edges: unknown,
) {
  const user = await requireAuth();

  await prisma.workflow.updateMany({
    where: { id, userId: user.id },
    data: {
      nodes: Array.isArray(nodes) ? (nodes as object) : [],
      edges: Array.isArray(edges) ? (edges as object) : [],
    },
  });
}

export async function triggerWorkflow(workflowId: string) {
  const user = await requireAuth();

  const workflow = await prisma.workflow.findFirst({
    where: { id: workflowId, userId: user.id },
  });

  if (!workflow) throw new Error("Workflow not found");

  const nodes = Array.isArray(workflow.nodes)
    ? (workflow.nodes as Array<{
        id: string;
        data?: { label?: string; nodeType?: string };
      }>)
    : [];

  const execution = await prisma.execution.create({
    data: {
      workflowId,
      trigger: "MANUAL",
      status: "RUNNING",
    },
  });

  for (const node of nodes) {
    await prisma.executionStep.create({
      data: {
        executionId: execution.id,
        nodeName: node.id,
        nodeType: node.data?.nodeType ?? "unknown",
        status: "SUCCESS",
        output: {},
        finishedAt: new Date(),
      },
    });
  }

  await prisma.execution.update({
    where: { id: execution.id },
    data: {
      status: "SUCCESS",
      finishedAt: new Date(),
    },
  });

  revalidatePath(`/workflows/${workflowId}`);
  return execution.id;
}

/** Latest execution + steps — canvas polls this for node status indicators */
export async function getWorkflowExecutionSnapshot(workflowId: string) {
  const user = await requireAuth();

  const execution = await prisma.execution.findFirst({
    where: { workflowId, workflow: { userId: user.id } },
    orderBy: { startedAt: "desc" },
    include: { steps: { orderBy: { startedAt: "asc" } } },
  });

  if (!execution) return null;

  return {
    executionId: execution.id,
    executionStatus: execution.status,
    finishedAt: execution.finishedAt?.toISOString() ?? null,
    steps: execution.steps.map((step) => ({
      nodeId: step.nodeName,
      status:
        step.status === "RUNNING"
          ? ("running" as const)
          : step.status === "SUCCESS"
            ? ("success" as const)
            : ("error" as const),
      error: step.error ?? undefined,
    })),
  };
}
