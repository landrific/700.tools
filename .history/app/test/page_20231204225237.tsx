"use client";
import Tasks from "./Tasks";
import { useGlobalState } from "./context/globalProvider";

export default function Home() {
  const { tasks } = useGlobalState();
  const { theme, allTasks, closeModal } = useGlobalState();
    
  return <Tasks title="All Tools" tasks={tasks} />;
}
