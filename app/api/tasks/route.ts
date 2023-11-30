

import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(req: Request) {
  
  
  try {
    
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    if (!session) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const { toolName, slogan, imageURL, description, twitter, website, plans, } = await req.json();

    if (!toolName ||  !website || !plans ) {
      return NextResponse.json({
        error: "Missing required fields",
        status: 400,
      });
    }
    if (!description) {
      return NextResponse.json({
        error: "Missing Description fields",
        status: 400,
      });
    }
    if (!imageURL) {
      return NextResponse.json({
        error: "Missing Logo",
        status: 400,
      });
    }

    if (toolName.length < 3) {
      return NextResponse.json({
        error: "Title must be at least 3 characters long",
        status: 400,
      });
    }

    

    const tasks = await prismadb.tools.findUnique({
      where: { toolName: toolName },
    });
  
    if (tasks) {
      await prismadb.tools.update({
        where: { toolName: toolName },
        data: {
          toolName,
          slogan,
          description,
          imageURL,
          Owner: user.email,
          twitter,
          plans,
          website,
          
        
        },
      });
      
      
    } else {
      await prismadb.tools.create({
        data: { toolName,
          slogan,
          description,
          Owner: user.email,
          twitter,
          plans,
          website,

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
    

    const tasks = await prismadb.tools.findMany({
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
   
    const { isAccepted,isRejected, toolName, id } = await req.json();

    

    const task = await prismadb.tools.update({
      where: {
        toolName: toolName,
      },
      data: {
        isAccepted,
        isRejected,
      },
    });

    return NextResponse.json(task);
  } catch (error) {
    console.log("ERROR UPDATING TASK: ", error);
    return NextResponse.json({ error: "Error deleting task", status: 500 });
  }
}
