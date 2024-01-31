import prisma from "@/lib/prisma";
import toolsTEST from "./tools";
import toolTEST2 from "./test";


export default async function HOME() {
 
  const tool = await prisma.tools.findMany({
    
  });

  return (
    <>

    <toolTEST2 tools={tool} />

    </>
  )
}
