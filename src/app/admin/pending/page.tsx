"use client";
import React from "react";
import { useGlobalState } from "@/src/app/admin/context/globalProvider";
import Tasks from "../Components/Tasks/Tasks";

function Page() {
  const { incompleteTasks } = useGlobalState();
  return <Tasks title="Pending Tools" tasks={incompleteTasks} />;
}

export default Page;
