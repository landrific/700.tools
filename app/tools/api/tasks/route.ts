import prisma from "@/app/utils/connect";

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    if (!user) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const { toolName, slogan, description, accepted, rejected } = await req.json();

    if (!toolName || !description) {
      return NextResponse.json({
        error: "Missing required fields",
        status: 400,
      });
    }

    if (toolName.length < 3) {
      return NextResponse.json({
        error: "Title must be at least 3 characters long",
        status: 400,
      });
    }

    const tasks = await prisma.tools.findMany({
      where: {
        toolName,
      },
    });

    if (tasks) {
      
      await prisma.tools.update({
        where: {
          toolName,
        },
        data: {
          toolName,
          slogan,
          description,
          isAccepted: accepted,
          isRejected: rejected,
          
        },
      });
    } else {
      await prisma.tools.create({
        data: {
          toolName,
          slogan,
          description,
          isAccepted: accepted,
          isRejected: rejected,
          
        },
      });
    }
    

    return NextResponse.json(tasks);
  } catch (error) {
    console.log("ERROR CREATING TASK: ", error);
    return NextResponse.json({ error: "Error creating task", status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    if (!user) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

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
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const { isAccepted, id } = await req.json();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const task = await prisma.tools.update({
      where: {
        toolName: id,
      },
      data: {
        isAccepted,
      },
    });

    return NextResponse.json(task);
  } catch (error) {
    console.log("ERROR UPDATING TASK: ", error);
    return NextResponse.json({ error: "Error deleting task", status: 500 });
  }
}
