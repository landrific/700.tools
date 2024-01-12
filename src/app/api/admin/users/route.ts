

import { NextResponse } from "next/server";
import prisma from "@/src/lib/prisma";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

export async function GET(req: Request) {
  try {
    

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
  
    const { email, role } = await req.json();



    const tool = await prisma.users.update({
      where: {
        email: email,
      },
      data: {
        role: role,
        
      },
    });

    return NextResponse.json(tool);
  } catch (error) {
    console.log("ERROR UPDATING tool: ", error);
    return NextResponse.json({ error: "Error deleting tool", status: 500 });
  }
}