"use client";

import React from 'react';
import { useGlobalState } from "@/app/context/globalProvider";


interface Props {
  title: string;
  
  tasks: any[];
}

function Tasks({ title, tasks }: Props) {


  return (
    {tasks.map((task) => (
      <p>{task.toolName}</p>
      
    ))}
  )

 
};

export default Tasks;
