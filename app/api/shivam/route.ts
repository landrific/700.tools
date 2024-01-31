

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";


export async function POST(req: Request) {

  try {

    const { Owner, toolName,toolUrl, slogan, imageURL, description, twitter, website, plans, paidTo } = await req.json();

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

    

  const Tools = await prisma.tools.findUnique({
    where: { toolUrl: toolUrl},
  });
 
  
    if (Tools) {
      await prisma.tools.update({
        where: { toolUrl: toolUrl },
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
          Owner: Owner || '',
          isAccepted: true,
        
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
          isAccepted: true,

          },
      });

      
      
    }
  

    return NextResponse.json(Tools);
  
  } catch (error) {
    console.log("ERROR CREATING Tool: ", error);
    return NextResponse.json({ error: "Error creating Tool", status: 500 });
  }

}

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


export async function PUT(req: Request) {
  try {
  
    const { isAccepted, isRejected, toolName,toolUrl, id } = await req.json();

  
    const tool = await prisma.tools.findUnique({
      where: { toolUrl: toolUrl, }
    })

    const Tool = await prisma.tools.update({
      where: {
        toolUrl: toolUrl,
      },
      data: {
        
        Clicks: (tool?.Clicks ?? 0) + 1,
        
      },
    });

    return NextResponse.json(Tool);
  } catch (error) {
    console.log("ERROR UPDATING Tool: ", error);
    return NextResponse.json({ error: "Error deleting Tool", status: 500 });
  }
}

