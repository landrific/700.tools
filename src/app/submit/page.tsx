import { Submit } from "./submit"
import prisma from '@/src/lib/prisma';

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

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
        
        {admin ? <Submit admins={user} /> : ''}

        
       
        </>
    )
}

