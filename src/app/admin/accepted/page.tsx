"use client";
import React from "react";
import { useGlobalState } from "@/src/app/admin/context/globalProvider";
import Tasks from "../Components/Tasks/Tasks";

function Page() {
  const { completedTasks } = useGlobalState();

  return <Tasks title="Accepted Tools" tasks={completedTasks} />;
}

export default Page;
