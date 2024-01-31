import prisma from "@/lib/prisma";
import toolsTEST from "./tools";
import ToolTest2 from "./test";


export default async function HOME() {
 
  const Tool = await prisma.tools.findMany({
    
  });

  return (
    <>

    <ToolTest2 tools={tool} />

    </>
  )
}
