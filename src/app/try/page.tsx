"use client";
import prisma from "@/src/lib/prisma";

interface Props {

  tools: any[];

  tool: any;
}


export default async function DatePage({ tools, tool }: Props) {
  
  const response = await fetch('api/tasks');
  const data = await response.json();
 
  
  return (
    <>
   {data}

   {tool}
    </>
  );
}
