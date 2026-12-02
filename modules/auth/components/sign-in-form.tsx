"use client";

import { useTransition } from "react";
import { RiGithubFill, RiGoogleFill } from "@remixicon/react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { authClient } from "@/lib/auth-client";

type SignInFormProps = {
  callbackURL?: string;
};

export function SignInForm({ callbackURL = "/" }: SignInFormProps) {
  const [isPending, startTransition] = useTransition();

  function handleSignIn(provider: "google" | "github") {
    startTransition(async () => {
      await authClient.signIn.social({
        provider,
        callbackURL,
      });
    });
  }

  return (
    <Card className="w-full max-w-sm border border-border/70 bg-card/95 shadow-xl">
      <CardHeader className="items-center gap-2 text-center">
        <CardTitle className="text-xl font-semibold tracking-tight">
          Welcome back
        </CardTitle>
        <CardDescription className="max-w-xs">
          Sign in to your account to continue to n8n.
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex-col items-stretch gap-3">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          <span>Continue with</span>
          <span className="h-px flex-1 bg-border" />
        </div>
        <Button
          type="button"
          variant="outline"
          className="w-full justify-start gap-3 border-border/70 bg-background hover:bg-muted/70"
          onClick={() => handleSignIn("github")}
          disabled={isPending}
        >
          <RiGithubFill className="size-5" />
          <span>Continue with GitHub</span>
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full justify-start gap-3 border-border/70 bg-background hover:bg-muted/70"
          onClick={() => handleSignIn("google")}
          disabled={isPending}
        >
          <RiGoogleFill className="size-5" />
          <span>Continue with Google</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
