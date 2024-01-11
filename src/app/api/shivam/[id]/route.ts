import prisma from "@/src/lib/prisma";

import { NextResponse } from "next/server";

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
   
    const { id } = params;

  

    const Tool = await prisma.tools.delete({
      where: {
        toolUrl: id,
      },
    });

    return NextResponse.json(Tool);
  } catch (error) {
    console.log("ERROR DELETING Tool: ", error);
    return NextResponse.json({ error: "Error deleting Tool", status: 500 });
  }
}
