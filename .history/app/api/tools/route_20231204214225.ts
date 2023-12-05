import { NextResponse } from "next/server";
import prismadb from "@/lib/prismadb";
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    

    const tasks = await prismadb.tools.findMany({
      where: {
        isActive: true,
      },
    });

    return NextResponse.json(tasks);
  } catch (error) {
    console.log("ERROR GETTING TASKS: ", error);
    return NextResponse.json({ error: "Error updating task", status: 500 });
  }
}