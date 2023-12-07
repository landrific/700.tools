
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { isAdm } from '@/lib/register';

import { PrismaClient } from '@prisma/client'
import { withAccelerate } from '@prisma/extension-accelerate'

const prisma = new PrismaClient().$extends(withAccelerate())

import { redirect } from 'next/navigation';



export default async function App() {

    const session = await getServerSession(authOptions);

    const user = session?.user || {};
    
    const adm = await isAdm();
  
  let isADMIN: boolean;

  if (adm === 'ADMIN') {
    isADMIN = true;
  } else {
    isADMIN = false;
  }
  
   
    if (!isADMIN) {
        redirect("/");
    }



    return (
        <>
        ADMIN PAGE 
        </>
    )
}