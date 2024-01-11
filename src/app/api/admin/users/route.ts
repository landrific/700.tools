

import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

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
  
    const { email, role } = await req.json();



    const Tool = await prisma.users.update({
      where: {
        email: email,
      },
      data: {
        role: role,
        
      },
    });

    return NextResponse.json(Tool);
  } catch (error) {
    console.log("ERROR UPDATING Tool: ", error);
    return NextResponse.json({ error: "Error deleting Tool", status: 500 });
  }
}