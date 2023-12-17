"use client"

import * as React from "react"


import { Icons } from "@/src/components/icons"

import { Button } from "@/src/components/ui/button"

import { Input } from "@nextui-org/react"
import { Label } from "@/src/components/ui/label"
import { useSearchParams, useRouter } from "next/navigation";
import { signIn } from "next-auth/react";

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function UserAuthForm({ className, ...props }: UserAuthFormProps) {
  const [isLoading, setIsLoading] = React.useState<boolean>(false)
  const [isLoading2, setIsLoading2] = React.useState<boolean>(false)

  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "";

  async function onSubmit(event: React.SyntheticEvent) {
    event.preventDefault()
    setIsLoading2(true)

    
    setTimeout(() => {
      setIsLoading2(false)
    }, 3000)
  }

  async function socials() {
    setIsLoading(true)
    signIn("google", { callbackUrl })
    setTimeout(() => {
      setIsLoading(false)
    }, 30000)
  }
  return (
    <div className={"grid gap-2"} {...props}>
     
      <Button onClick={socials} variant="outline" type="button" disabled={isLoading}>
        {isLoading ? (
          <Icons.spinner className="w-4 h-4 mr-2 animate-spin" />
        ) : (
          <Icons.google className="w-4 h-4 mr-2" />
        )}{" "}
        Sign In with Google
      </Button>
      
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="px-2 bg-background text-muted-foreground">
            
          </span>
        </div>
      </div>
      
      
      
    </div>
  )
}