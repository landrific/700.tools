import { ProductHubLinkPage } from "./link"
import prisma from "@/lib/prisma";

import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";

import { redirect } from "next/navigation";


export default async function Create () {
    const session = await getServerSession(authOptions);

  const user = session?.user || {};


  const admin = await prisma.users.findUnique({
    where: {
      email: user.email || '',
      role: "ADMIN",
    },
  });

  if (!admin) {
    redirect("/");
  }

  

    return (
        <>
        
        {admin ? <ProductHubLinkPage  /> : ''}

        
       
        </>
    )
}
