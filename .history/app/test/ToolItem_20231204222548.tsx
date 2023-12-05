"use client";
import { useGlobalState } from "@/app/context/globalProvider";
import React from "react";
import styled from "styled-components";
import TaskItem from "./Taskitem";

import Link from "next/link";

interface Props {
  title: string;
  
  tasks: any[];
}


function Tasks({ title, tasks }: Props) {
  const { theme, isLoading, openModal, modal, allTasks } = useGlobalState();
  
function reload() {
  allTasks();
}
  return (
  

      <div className="grid tasks">
        {tasks.map((task) => (
           <TaskItem
           key={task.id}
           toolName={task.toolName}
           slogan={task.slogan}
           imageURL={task.imageURL}
           twitter={task.twitter}
           description={task.description}
           createdAt={task.createdAt}
           isAccepted={task.isAccepted}
           isRejected={task.isRejected}
           id={task.id}
         />
        ))}
        
      </div>
    
  );
}


export default Tasks;
