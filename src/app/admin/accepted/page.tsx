"use client";
import React from "react";
import { useGlobalState } from "@/src/app/admin/context/globalProvider";
import Tools from "../Components/Tools/Tools";

function Page() {
  const { completedTools } = useGlobalState(); 

  return <Tools title="Accepted Tools" Tools={completedTools} />; 
  
}

export default Page;
