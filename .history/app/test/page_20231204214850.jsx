// pages/index.tsx

import { useEffect, useState } from 'react';

interface Tool {
  id: string;
  Owner?: string;
  toolName: string;
  slogan?: string;
  imageURL?: string;
  // Add other fields you want to include
}

const Home: React.FC = () => {
  const [tools, setTools] = useState<Tool[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/tools');
        const data: Tool[] = await response.json();
        setTools(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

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

export default Home;
