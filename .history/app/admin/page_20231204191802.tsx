"use client";
import Tasks from "./Components/Tasks/Tasks";
import { useGlobalState } from "./context/globalProvider";
import React, { useEffect, useState } from "react";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { isAdm } from '@/lib/register';

import { PrismaClient } from '@prisma/client';

import { redirect } from 'next/navigation';
const prisma = new PrismaClient();

export default async function Home() {
  const { tasks } = useGlobalState();
  const { theme, allTasks, closeModal } = useGlobalState();
  const [adm, setAdm] = React.useState("");
 

let isADMIN: boolean;

if (adm === 'digi.vcc@gmail.com') {
  isADMIN = true;
} else {
  isADMIN = false;
}

 

  useEffect(() => {
    const checkUserRole = async () => {
      const session = await getServerSession(authOptions);

  const user = session?.user || {};
  
  
  setAdm(user?.email);

    };

    checkUserRole();
  }, []);

  return (
    <>
    {isADMIN ? "<Tasks title='All Tools' tasks={tasks} />" : 'noo'}
    </>
  );
}
