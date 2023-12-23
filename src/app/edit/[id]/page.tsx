import { Submit } from "./submit"
import prisma from '@/src/lib/prisma';

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { redirect } from "next/navigation";

export default async function  Edit({ params }: { params: { id: any } }) {
    const session = await getServerSession(authOptions);

  const user = session?.user || {};

  const admin = await prisma.users.findUnique({
    where: {
      email: user.email || '',
  
    },
  });

  const tool = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
  
    },
  });

  if (admin?.role !== "ADMIN" && user.email !== tool?.Owner || !tool) {
    redirect("/");
  } 



    return (
        <>

        {admin?.role === "ADMIN" || user.email === tool.Owner && tool ? (
          <Submit user={user} tool={tool} />
        ) : (
        ''
        )
       
        }

        </>
    )
}