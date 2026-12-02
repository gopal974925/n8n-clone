import { Suspense } from "react";
import { SignInForm } from "@/modules/auth/components/sign-in-form";
import {
  Card,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { requireunauth } from "@/modules/auth/actions";

export default function SignInPage() {
  return (
    <Suspense fallback={<SignInFallback />}>
      <SignInContent />
    </Suspense>
  );
}

async function SignInContent() {
  await requireunauth();
  return <SignInForm />;
}

function SignInFallback() {
  return (
    <Card
      role="status"
      aria-label="Checking your sign-in status"
      aria-busy="true"
      className="w-full max-w-sm border border-border/70 bg-card/95 shadow-xl"
    >
      <span className="sr-only">Checking your sign-in status...</span>
      <CardHeader className="items-center gap-2">
        <Skeleton className="h-6 w-36" />
        <Skeleton className="h-4 w-56" />
      </CardHeader>
      <CardFooter className="flex-col items-stretch gap-3">
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-9 w-full" />
      </CardFooter>
    </Card>
  );
}