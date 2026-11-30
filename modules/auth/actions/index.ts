"use server";
import {headers} from "next/headers";
import {auth} from "@/lib/auth";
import{redirect} from "next/navigation";


export async function getCurrentUser() {
    const session = await auth.api.getSession({
        headers:await headers(),
    });
    return session?.user ?? null;
}

export async function requireAuth() {
    const user=await getCurrentUser();
    if(!user){
        redirect("/sign-in");
    }
    return user;
}


export async function requireunauth(){
    const user=await getCurrentUser();
    if(user){
        redirect("/");
    }
}

export async function signIn(callbackURL:string="/",provider:"google"|"github") {
    const result =await auth.api.signInSocial({
        body:{
            provider,
            callbackURL,
            disableRedirect:true
        },
        headers:await headers(),
    });
    return result.url;
}

export async function signOut(callbackURL:string="/sign-in") {
   await auth.api.signOut({
        headers:await headers(),
    });
    redirect(callbackURL);
}