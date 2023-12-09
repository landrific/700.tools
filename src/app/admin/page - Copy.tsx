
import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";

import { isAdm } from '@/src/lib/register';

import prisma from "@/src/lib/prisma";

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