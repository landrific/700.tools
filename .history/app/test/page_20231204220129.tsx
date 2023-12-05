import prismadb from "@/lib/prismadb";

export default  async function Home() {

  const userApiLimit = await prismadb.tools.findUnique({
    where: { isActive: true, },
  });

  return (
    <div>
      <h1>Tools</h1>
      {tools.length > 0 ? (
        <ul>
          {tools.map(tool => (
            <li key={tool.id}>
              <h2>{tool.toolName}</h2>
              {tool.slogan && <p>Slogan: {tool.slogan}</p>}
              {tool.imageURL && <img src={tool.imageURL} alt={`${tool.toolName} Image`} />}
              {/* Add other fields you want to display */}
            </li>
          ))}
        </ul>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

