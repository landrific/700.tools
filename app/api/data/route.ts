

import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";
import ToolItem from "../../admin/Components/ToolItem/ToolItem";


export async function POST(req: Request) {
 
  try {
    
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    

    const users = await prisma.users.findUnique({
      where: {
        email: user?.email || '',
      },

      include: {
        tools: true,
      }
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized", status: 401 });
    }

    const { toolName,toolUrl, slogan, imageURL, description, twitter, website, plans, paidTo, reffer } = await req.json();

    const mytools = await prisma.tools.findUnique({
      where: { toolUrl: toolUrl },
    });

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
   {/* if (!imageURL) {
      return NextResponse.json({
        error: "Missing Logo",
        status: 400,
      });
    }
  */}

    

      
      if (users && users.tools.length >= users.toolsLimit ) {
        return NextResponse.json({
          error: `Limit Reached ${users.toolsLimit}`,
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
  const Tools = await prisma.tools.findUnique({
    where: { toolUrl: toolUrl},
  });

  
    if (Tools) {
      await prisma.tools.update({
        where: { toolUrl: toolUrl },
        data: {
          toolName,
          slogan,
          description,
          imageURL,
          Owner: user.email,
          twitter,
          plans,
          website,
          reffer,
          
          
        
        },
      });

      await prisma.users.update({
        where: { email: user?.email },
        data: {
          toolName,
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
          paidTo,
          reffer,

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
  

    return NextResponse.json(Tools);
  }
  } catch (error) {
    console.log("ERROR CREATING Tool: ", error);
    return NextResponse.json({ error: "Error creating Tool", status: 500 });
  }

}

export async function GET(req: Request) {
  try {
    
    const session = await getServerSession(authOptions);

    const user = session?.user || {};

    const Tools = await prisma.tools.findMany({
      where: {
        Owner: user.email || '',
        isAccepted: true,

        paidTo: {
          gt: new Date()
        }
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

    const session = await getServerSession(authOptions);

    const user = session?.user || {};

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

