"use client";
import React from "react";
import { useGlobalState } from "@/src/app/admin/context/globalProvider";
import Tools from "../Components/Tools/Tools";

function Page() {
  const { incompleteTools } = useGlobalState();
  return <Tools title="Pending Tools" Tools={incompleteTools} />; 
}

export default Page; 
