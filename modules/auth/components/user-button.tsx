"use client";
import {useTransition} from "react";
import {Spinner} from "@/components/ui/spinner";
import {Button} from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut } from "../actions";
import { Avatar } from "@/components/ui/avatar";



type UserButtonProps = {
    user: {
        name: string;
        email: string;
        image: string;
    };
};

export function UserButton({ user }: UserButtonProps) {
    const [isPending, startTransition] = useTransition();
    const initials = user.name
        .split(" ")
        .map((name) => name[0])
        .join("")
        .toUpperCase();

        function handleSignOut() {
            startTransition(async () => {
                await signOut();
            });
        }
}


return (
    <DropdownMenu>
        <DropdownMenuTrigger 
        render={
            <Button variant="ghost" className="relative h-8 w-8 rounded-full" size="icon">
                <Avatar size="sm" className="h-8 w-8 rounded-full">
                    
        }
    </DropdownMenu>
)