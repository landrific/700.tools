import prismadb from "@/lib/prismadb";

export default  async function Home() {

  const tools = await prismadb.tools.findMany({
    where: {  },
  });

  return (
    <div>
     {tools.toolName}
    </div>
  );
};

