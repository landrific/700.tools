

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    

    const tools = await prisma.tools.findMany({
      where: {
        
      },
    });

    return NextResponse.json(tools);
  } catch (error) {
    console.log("ERROR GETTING toolS: ", error);
    return NextResponse.json({ error: "Error updating tool", status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
   
    const { isAccepted, isRejected, isPromoted ,toolUrl, isVerified, paidTo } = await req.json();

    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const tools = await prisma.tools.update({
      where: {
        toolUrl: toolUrl,
      },
      data: {
        isAccepted,
        isRejected,
        acceptedBy: user.name,
        isPromoted,
        isVerified,
        paidTo,
        
      },
    });

    return NextResponse.json(tools);
  } catch (error) {
    console.log("ERROR UPDATING tool: ", error);
    return NextResponse.json({ error: "ERROR DELETING TOOL", status: 500 });
  }
}