import { Submit } from "./submit"
import prisma from "@/lib/prisma";

import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";
import { Router } from "express";
import { redirect } from "next/navigation";


export default async function Create () {
    const session = await getServerSession(authOptions);

  const user = session?.user || {};


  const subscription = await prisma.subscription.findUnique({
    where: {
      email: user.email || '',
      status: {
        in: ['active', 'paid'],
      },
      renewsAt: {
        // Use 'gt' (greater than) to filter for future dates
        gt: new Date(),
      },
    
    },
  });

  if (!subscription) {
    redirect("/plans");
  }

    return (
        <>
        {subscription ? <Submit /> : ''}
       
        </>
    )
}