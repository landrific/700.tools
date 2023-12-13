"use client";
import React from "react";
import { useGlobalState } from "@/src/app/admin/context/globalProvider";
import Tasks from "../Components/Tasks/Tasks";

function Page() {
  const { importantTasks } = useGlobalState();
  return <Tasks title="Rejected Tools" tasks={importantTasks} />;
}

export default Page;
