"use client";
import { useGlobalState } from "@/app/context/globalProvider";
import React from "react";
import styled from "styled-components";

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
    <>
    
        {tasks.map((task) => (
          <p>{task.id}</p>
         
        ))}
      
    </>
  );
}


export default Tasks;
