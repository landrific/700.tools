import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { cn } from "@/src/lib/utils"
import { button } from "@nextui-org/react" 
import { UserAuthForm } from "./user-auth-form"

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { redirect } from "next/navigation"
export const metadata: Metadata = {
  title: "Login",
  description: "Login - 700.tools",
}

export default async function AuthenticationPage() {
  const session = await getServerSession(authOptions);

  if (session) {
redirect("/");
  }
  return (
    <>
     
      <div className="w-full">
       
        
        <div className="lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">
                Create an account
              </h1>
              <p className="text-sm text-muted-foreground">
                Enter your email below to create your account
              </p>
            </div>
            <UserAuthForm />
            <p className="px-8 text-sm text-center text-muted-foreground">
              By clicking continue, you agree to our{" "}
              <Link
                href="/legal/terms"
                className="underline underline-offset-4 hover:text-primary"
              >
                Terms & Conditions
              </Link>{" "}
              and{" "}
              <Link
                href="/legal/privacy"
                className="underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  )
}