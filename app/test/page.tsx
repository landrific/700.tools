"use client"
import React, { useState } from "react";
import { Input } from "@nextui-org/react";
import { register } from "@/lib/register";

import prismadb from "@/lib/prismadb";

import { PrismaClient } from '@prisma/client'


const prisma = new PrismaClient()

async function handleRegistration(email: any) {
 
     
 
    
      const users = await prisma.users.findMany({ 
        where: { 
          email: { 
            contains: email,
          },
        },
       
        
      });
  
     
    
      if (users) {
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
}

export default function App() {
  const [value, setValue] = React.useState("");

  function handleGet() {
    handleRegistration(value);
  }

  return (
    <div className="w-full flex flex-col gap-2 max-w-[240px]">
      <Input
        label="Email"
        placeholder="Enter your email"
        value={value}
        onValueChange={setValue}
      />
      <p onClick={handleGet} className="text-default-500 text-small">
        Input value: {value}
      </p>
    </div>
  );
}
