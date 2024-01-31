import prisma from "@/lib/prisma";

import { NextResponse } from "next/server";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
   
    const { id } = params;

  

    const tool = await prisma.tools.delete({
      where: {
        toolUrl: id,
      },
    });

    return NextResponse.json(tool);
  } catch (error) {
    console.log("ERROR DELETING TOOL: ", error);
    return NextResponse.json({ error: "ERROR DELETING TOOL", status: 500 });
  }
}
