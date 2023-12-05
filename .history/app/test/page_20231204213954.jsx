"use client"

import prismadb from '@/lib/prismadb';
import { useState, useEffect } from 'react';

function Home() {
  const [toolsData, setToolsData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = prismadb.tools.findMany ({
          where: {
            isActive: true,
          }
        })
        
        setToolsData(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>Tools</h1>
      {toolsData ? (
        <div>
          <p>Total Tools: {toolsData.toolCount}</p>
          <ul>
            {toolsData.tools.map(tool => (
              <li key={tool.id}>
                <h2>{tool.toolName}</h2>
                <p>{tool.description}</p>
                {/* Add other fields you want to display */}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default Home;
