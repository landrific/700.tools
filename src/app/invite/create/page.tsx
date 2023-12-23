import { Submit } from "./submit"
import prisma from '@/src/lib/prisma';

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import { Router } from "express";
import { redirect } from "next/navigation";


export default async function Create () {
    const session = await getServerSession(authOptions);

  const user = session?.user || {};



    return (
        <>
        <Submit />
       
        </>
    )
}