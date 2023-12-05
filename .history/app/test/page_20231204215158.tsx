import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const Home: React.FC<{ tools: Tools[] }> = ({ tools }) => {
  return (
    <div>
      <h1>Tool List</h1>
      <ul>
        {tools.map((tool) => (
          <li key={tool.id}>
            <strong>ID:</strong> {tool.id}, <strong>Tool Name:</strong> {tool.toolName}, <strong>Created At:</strong> {tool.createdAt.toString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export async function getStaticProps() {
  const tools = await prisma.tools.findMany();
  return {
    props: {
      tools,
    },
  };
}

export default Home;
