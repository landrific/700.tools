import FetchData from "./fetch"
import prisma from "@/lib/prisma";

import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";

import { redirect } from "next/navigation";
import { useSearchParams } from 'next/navigation';

export default async function Create () {
    const session = await getServerSession(authOptions);

  const user = session?.user || {};

const searchParams = useSearchParams();
  const url = searchParams.get('url') || 'https://example.com';
    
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
        
        {admin ? <FetchData searchParams={{ url }} /> : ''}

        
       
        </>
    )
}
