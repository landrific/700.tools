

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    

    const Tools = await prisma.tools.findMany({
      where: {
        
      },
    });

    return NextResponse.json(Tools);
  } catch (error) {
    console.log("ERROR GETTING ToolS: ", error);
    return NextResponse.json({ error: "Error updating Tool", status: 500 });
  }
}

export async function POST(req: Request) {
  try {
   
    const { isAccepted, isRejected, isPromoted ,toolUrl, isVerified, paidTo, endsPromoted } = await req.json();

    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const Tool = await prisma.tools.update({
      where: {
        toolUrl: toolUrl,
      },
      data: {
        isAccepted,
        isRejected,
        acceptedBy: user.name,
        isPromoted,
        isVerified,
        endsPromoted,
        paidTo,
        createdAt: new Date(),
      },
    });

    return NextResponse.json(Tool);
  } catch (error) {
    console.log("ERROR UPDATING Tool: ", error);
    return NextResponse.json({ error: "Error deleting Tool", status: 500 });
  }
}
