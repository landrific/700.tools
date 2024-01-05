

import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

export async function GET(req: Request) {
  try {
    

    const tasks = await prisma.tools.findMany({
      where: {
        
      },
    });

    return NextResponse.json(tasks);
  } catch (error) {
    console.log("ERROR GETTING TASKS: ", error);
    return NextResponse.json({ error: "Error updating task", status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
   
    const { isAccepted, isRejected, isPromoted ,toolUrl, isVerified } = await req.json();

    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const task = await prisma.tools.update({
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

    return NextResponse.json(task);
  } catch (error) {
    console.log("ERROR UPDATING TASK: ", error);
    return NextResponse.json({ error: "Error deleting task", status: 500 });
  }
}