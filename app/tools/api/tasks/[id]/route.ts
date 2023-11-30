import prisma from "@/app/utils/connect";

import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
   
    const { id } = params;
    const session = await getServerSession(authOptions);

    const user = session?.user || {};
    
    if (!user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const task = await prisma.tools.delete({
      where: {
        toolName: id,
      },
    });

    return NextResponse.json(task);
  } catch (error) {
    console.log("ERROR DELETING TASK: ", error);
    return NextResponse.json({ error: "Error deleting task", status: 500 });
  }
}
