import prisma from "@/lib/prisma";
import ToolsTEST from "./tools";
import ToolTEST2 from "./test";


export default async function HOME() {
 
  const tool = await prisma.tools.findMany({
    
  });

  return (
    <>

    <ToolTEST2 tools={tool} />

    </>
  )
}
