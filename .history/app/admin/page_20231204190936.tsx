"use client";
import Tasks from "./Components/Tasks/Tasks";
import { useGlobalState } from "./context/globalProvider";
import { useEffect } from "react";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { isAdm } from '@/lib/register';

import { PrismaClient } from '@prisma/client';

import { redirect } from 'next/navigation';
const prisma = new PrismaClient();

export default async function Home() {
  const { tasks } = useGlobalState();
  const { theme, allTasks, closeModal } = useGlobalState();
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

  useEffect(() => {
    const checkUserRole = async () => {
      if (!adm) {
        // Redirect to login if user is not authenticated
        redirect("/");
        return;
      }

     

      if (adm !== "ADMIN") {
        // Redirect to home page if the user is not an admin
        redirect("/");
      }
    };

    checkUserRole();
  }, []);
  
  return (
    <>
    {adm ? <Tasks title="All Tools" tasks={tasks} /> : 'noo'}
    </>
  );
}
