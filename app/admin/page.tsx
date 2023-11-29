
import { getServerSession } from 'next-auth'
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

import { isAdm } from '@/lib/register';

import { PrismaClient } from '@prisma/client';

import { redirect } from 'next/navigation';
const prisma = new PrismaClient();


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