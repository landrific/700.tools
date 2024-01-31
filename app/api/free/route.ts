

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";
import toolItem from "../../admin/Components/toolItem/toolItem";

export async function POST(req: Request) {

  try {
    
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

 

    if (!session) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const { Owner, toolName,toolUrl, slogan, imageURL, description, twitter, website, plans, paidTo } = await req.json();

    if (!toolName) {
      return NextResponse.json({
        error: "Missing toolName fields",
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
  const tools = await prisma.tools.findUnique({
    where: { toolUrl: toolUrl},
  });
 
  
    if (tools) {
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
          paidTo: "2024-05-23T03:52:42.000Z",
          Owner: Owner || '',
        
        },
      });

      
      
    } else {
      await prisma.tools.create({
        data: {
          
          toolName,
          toolUrl,
          slogan,
          description,
          imageURL,
          twitter,
          plans,
          website,
          paidTo: "2024-05-23T03:52:42.000Z",
          Owner,

          },
      });

      
      
    }
  

    return NextResponse.json(tools);
  }
  } catch (error) {
    console.log("ERROR CREATING tool: ", error);
    return NextResponse.json({ error: "Error creating tool", status: 500 });
  }

}

export async function GET(req: Request) {
  try {
    
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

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
  
    const { isAccepted, isRejected, toolName,toolUrl, id } = await req.json();

    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const tool = await prisma.tools.findUnique({
      where: { toolUrl: toolUrl, }
    })

    const tools = await prisma.tools.update({
      where: {
        toolUrl: toolUrl,
      },
      data: {
        
        Clicks: (tool?.Clicks ?? 0) + 1,
        
      },
    });

    return NextResponse.json(tools);
  } catch (error) {
    console.log("ERROR UPDATING tool: ", error);
    return NextResponse.json({ error: "Error deleting tool", status: 500 });
  }
}

