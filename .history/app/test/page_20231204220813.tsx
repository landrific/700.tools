"use client"

import React from 'react';
import ToolItem from './ToolItem'; // Adjust the path based on your project structure
import prismadb from '@/lib/prismadb';

export default async function Home() {
  const tools = await prismadb.tools.findMany({
    where: {},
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
      <h1>Tool List</h1>
      <ul>
        {tools.map((tool) => (
          <ToolItem key={tool.id} {...tool} />
        ))}
      </ul>
    </div>
  );
}
