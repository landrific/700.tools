"use client"

import React from 'react';
import ToolItem from './ToolItem'; // Adjust the path based on your project structure
import prismadb from '@/lib/prismadb';
import { useGlobalState } from "../context/globalProvider";


export default function Home() {
  const { tasks } = useGlobalState();

  return (
    <div>
      <h1>Tool List</h1>
      
          <ToolItem tasks={tasks} />
       
    </div>
  );
}
