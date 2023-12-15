"use client";
import prisma from "@/src/lib/prisma";

interface Props {

  tools: any;

  tool: any;
}


export default async function DatePage({ tools, tool }: Props) {
  

 

  const currentDate = new Date();
  const formattedDate = currentDate.toDateString();


  localStorage.setItem("date", "2023");

  const date = localStorage.getItem("date");

  await prisma.tools.update({
    where:{
      toolUrl: tool,
    },

    data: { views: tools.views + 1 }
  })

  return (
    <>
   {tool}
     {currentDate}
    </>
  );
}
