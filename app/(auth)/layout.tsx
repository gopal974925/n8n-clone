import { ModeToggle } from "@/components/ui/mode-toggle";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-svh flex-col items-center justify-center p-6">
      <div className="absolute right-4 top-4">
        <ModeToggle />
      </div>
      {children}
    </div>
  );
}