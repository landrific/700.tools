"use client";
import Tasks from "./Components/Tasks/Tasks";
import { useGlobalState } from "@/src/app/admin/context/globalProvider";

export default function Home() {
  const { tasks } = useGlobalState();
  const { theme, allTasks, closeModal } = useGlobalState();
  
  allTasks();
  return <Tasks title="All Tools" tasks={tasks} />;
}
