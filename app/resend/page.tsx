import React from 'react';
import prisma from "@/lib/prisma";

import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";

export default async function App() {
  
  const session = await getServerSession(authOptions);

    const user = session?.user || {};

    

    const users = await prisma.users.findUnique({
      where: {
        email: user.email || '',
      },

      include: {
        tools: true,
      }
    });

  let test = "no";

  if (users && users.tools.length >= users.toolsLimit) {
    test = "yeaaaaaaah";
  }

  const tools = await prisma.tools.findMany({
    where: {
      Owner: 'digi.vcc@gmail.com', // Consider using the dynamic email from the user query
    },
  });

  const toolNames = users?.tools.map((tool: any) => tool.toolName).join(', '); // Accessing tool names from the array
  const a2 = users?.toolsLimit;
  const all = users?.tools.length;

  return (
    <React.Fragment>
      {user.email}
      
      PAGE ||||--
      {test} --/ {toolNames}
      { (all ?? 0) >= (a2 ?? 0) ?'yes' : "no"} / {all} / {a2}
    </React.Fragment>
  );
}
