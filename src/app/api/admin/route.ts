

import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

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
   
    const { isAccepted, isRejected, isPromoted ,toolUrl, isVerified } = await req.json();

    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const tool = await prisma.tools.update({
      where: {
        toolUrl: toolUrl,
      },
      data: {
        isAccepted,
        isRejected,
        acceptedBy: user.name,
        isPromoted,
        isVerified,
        
      },
    });

    return NextResponse.json(tool);
  } catch (error) {
    console.log("ERROR UPDATING tool: ", error);
    return NextResponse.json({ error: "Error deleting tool", status: 500 });
  }
}