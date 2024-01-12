import prisma from "@/src/lib/prisma";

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
    console.log("ERROR DELETING tool: ", error);
    return NextResponse.json({ error: "Error deleting tool", status: 500 });
  }
}
