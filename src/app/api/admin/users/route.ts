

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
  
    const { email, role } = await req.json();



    const task = await prisma.users.update({
      where: {
        email: email,
      },
      data: {
        role: role,
        
      },
    });

    return NextResponse.json(task);
  } catch (error) {
    console.log("ERROR UPDATING TASK: ", error);
    return NextResponse.json({ error: "Error deleting task", status: 500 });
  }
}