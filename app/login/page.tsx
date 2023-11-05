import { Metadata } from "next"
import Image from "next/image"

import { cn } from "@/lib/login/utils"


import { DemoCreateAccount } from "@/components/login"


export const metadata: Metadata = {
  title: "Cards",
  description: "Examples of cards built using the components.",
}

function DemoContainer({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex items-center justify-center [&>div]:w-full",
        className
      )}
      {...props}
    />
  )
}

export default function CardsPage() {
  return (
    <>
      
      <div className="items-start justify-center gap-6 rounded-lg p-8 md:grid lg:grid-cols-2 ">
        <div className="col-span-2 grid items-start gap-6 ">
          <DemoContainer>
            <DemoCreateAccount />
          </DemoContainer>
          
        </div>
       
       
      </div>
    </>
  )
}