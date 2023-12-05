import prismadb from "@/lib/prismadb";

export default  async function Home() {

  const tools = await prismadb.tools.findMany({
    where: {  },
    orderBy: [
      {
        isPromoted: 'desc', // Put promoted tools first
      },
      {
        createdAt: 'desc', // Sort by createdAt in descending order
      },
    ],
  });

  return (
    <div>
     {tools.map((tool) => (
          <li key={tool.id}>
            <strong>ID:</strong> {tool.id}, <strong>Tool Name:</strong>{' '}
            {tool.toolName}, <strong>Created At:</strong> {tool.createdAt.toString()},
            <strong>Is Promoted:</strong> {tool.isPromoted ? 'Yes' : 'No'}
          </li>
        ))}
    </div>
  );
};

