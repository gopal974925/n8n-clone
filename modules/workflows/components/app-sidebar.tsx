"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenuButton,
  SidebarMenu,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { WorkflowIcon } from "lucide-react";

export function AppSidebar() {
  const pathname = usePathname();
  const isDashboard = pathname === "/";
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton className="lg" render={<Link href="/" />}>
              <div className="flex size-12 items-center justify-center rounded-2xl">
                <WorkflowIcon strokeWidth={2} className="size-6" />
              </div>
              <div className="grid flex-1 text-left leading-tight">
                <span className="truncate font-semibold">n8n clone</span>
                <span className="truncate text-xs text-muted-foreground">
                  Workflow automation
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
            <SidebarGroupLabel>
                Workspace
            </SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                        isActive={isDashboard}
                        tooltip="Workflow"
                        render={<Link href="/"/>}   
                        >
                          <WorkflowIcon strokeWidth={2} />
                          <span>Workflows</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        {/* <NetworkflowButton className="w-full"/> */}
      </SidebarFooter>
    </Sidebar>
  );
}
