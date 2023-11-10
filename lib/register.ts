"use client"


import React, { useState } from "react";

import { PrismaClient } from '@prisma/client';

import { useRouter } from 'next/navigation';

const prisma = new PrismaClient();

export const register = async (email: any) => {
  const [value, setValue] = React.useState(email);
 
if (email) {
    const users = await prisma.users.findUnique({
      where: { toolName: email },
    });
setValue(users?.email);
  }
  

   
  
    if (value) {
      await prisma.users.update({
        where: { toolName: email },
        data: { name: email, email: email, toolName: email },
      });
    } else {
      await prisma.users.create({
        data: { name: email, email: email, toolName: email },
      });
    }
  
    return users;
   
  };

 

 