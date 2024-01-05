

import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import TaskItem from "../../admin/Components/TaskItem/TaskItem";


export async function POST(req: Request) {
  
  
  try {
    
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const getUser = await prisma.subscription.findUnique({
      where: { email: user.email || '' },
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const { toolName, toolUrl, slogan, imageURL, description, twitter, website, plans, } = await req.json();

    if (!toolName) {
      return NextResponse.json({
        error: "Missing ToolName fields",
        status: 400,
      });
    }

  

    if (!website) {
      return NextResponse.json({
        error: "Missing Website fields",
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

    
if (user.email) {
  const tasks = await prisma.tools.findUnique({
    where: { toolUrl: toolUrl},
  });
 
  
    if (tasks) {
      await prisma.tools.update({
        where: { toolUrl: toolUrl },
        data: {
          toolName,
          slogan,
          description,
          imageURL,
        
          twitter,
          plans,
          website,
          paidTo: getUser?.renewsAt,
          
        
        },
      });

      
      
    } else {
      await prisma.tools.create({
        data: {
          toolName,
          toolUrl,
          slogan,
          description,
          Owner: user.email,
          imageURL,
          twitter,
          plans,
          website,
          reffer: "PAID",
          paidTo: getUser?.renewsAt || '',

          },
      });

      await prisma.users.create({
        data: {
          toolName,
          
          email: user.email,
          name: user.name,
          image: user.image,
          role: "USER",

         

           },
      });
      
    }
  

    return NextResponse.json(tasks);
  }
  } catch (error) {
    console.log("ERROR CREATING TASK: ", error);
    return NextResponse.json({ error: "Error creating task", status: 500 });
  }

}

export async function GET(req: Request) {
  try {
    
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const tasks = await prisma.tools.findMany({
      where: {
        Owner: user.email || '',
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
   
    const { isAccepted, isRejected, toolName,toolUrl, id } = await req.json();

    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const tool = await prisma.tools.findUnique({
      where: { toolUrl: toolUrl, }
    })

    const task = await prisma.tools.update({
      where: {
        toolUrl: toolUrl,
      },
      data: {
        
        Clicks: (tool?.Clicks ?? 0) + 1,
        
      },
    });

    await prisma.analytics.create({
      data: {
        
        Owner: tool?.Owner,
        toolUrl: toolUrl,
        Clicks: 1,
        
      },
    });

    return NextResponse.json(task);
  } catch (error) {
    console.log("ERROR UPDATING TASK: ", error);
    return NextResponse.json({ error: "Error deleting task", status: 500 });
  }
}

