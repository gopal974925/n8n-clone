"use client";

import {useTransition} from "react";
import {auth} from "@/lib/auth";
import {Button} from "@/components/ui/button";
import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
}
from "@/components/ui/card";

import {Spinner} from "@/components/ui/spinner";
import { authClient } from "@/lib/auth-client";


export function SignInForm({callbackURL}:{callbackURL:string}) {
    const [isPending, startTransition] = useTransition();

    function handleSignIn(provider: "google" | "github") {
        startTransition(async()=>{
           await authClient.signIn.social({
            provider,
            callbackUrl: "/",
           })
        })
    }}

return (
    <Card className="w-full max-w-sm">
        <CardHeader>
            <CardTitle>Welcome to n8n</CardTitle>
            <CardDescription>
                Sign in to your account to continue
            </CardDescription>
        </CardHeader>
            
        <CardFooter>
            <Button 
            type="button" 
            onClick={()=>handleSignIn("github")} 
            disabled={isPending}>
              Continue with github
            </Button>
            <Button
            type="button"
            onClick={()=>handleSignIn("google")}
            disabled={isPending}
            >
                Continue with Google
            </Button>
        </CardFooter>
    </Card>
)