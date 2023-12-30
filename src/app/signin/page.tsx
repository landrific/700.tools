import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import { cn } from "@/src/lib/utils"
import { button } from "@nextui-org/react" 
import { UserAuthForm } from "./user-auth-form"

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { redirect } from "next/navigation"


const metadata = {
  title: '700.tools - List and Grow Your Tools',
  description: "700.tools is a dynamic platform that empowers tool owners to effortlessly list their services, expand their reach, and maximize growth potential. Join our community of tool enthusiasts and enthusiasts alike, and experience the ultimate hub for tool sharing and discovery. Whether you're a professional offering your services or a user in need, 700.tools is your go-to destination for connecting and thriving in the world of tools.",
  image: 'https://cdn.700.tools/feature.jpg',
};

export default async function AuthenticationPage() {
  const session = await getServerSession(authOptions);

  if (session) {
redirect("/");
  }
  return (
    <>
     <html lang="en">
      <head>
      <link rel="icon" type="image/x-icon" href="/favicon.png" sizes="any" />
    <title>{"Login - " + metadata.title}</title>
  <meta name="description" content={metadata.description} />
  <meta property="og:title" content={metadata.title} />
  <meta property="og:description" content={metadata.description} />
  <meta property="og:image" content={metadata.image} />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={metadata.title} />
  <meta name="twitter:description" content={metadata.description} />
  <meta name="twitter:image" content={metadata.image} />
  </head>
  <body>
      <div className="w-full">
       
        
        <div className="lg:p-8">
          <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">
                Login to 700.tools
              </h1>
              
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

      </body>
    </html>
    </>
  )
}