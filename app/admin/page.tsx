"use client";
import Tasks from "./Components/Tasks/Tasks";
import { useGlobalState } from "@/app/context/globalProvider";

export default function Home() {
  const { tasks } = useGlobalState();
  const { theme, allTasks, closeModal } = useGlobalState();
    
  return <Tasks title="All Tools" tasks={tasks} />;
}
