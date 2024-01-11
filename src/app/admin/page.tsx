"use client";
import Tools from "./Components/Tools/Tools";
import { useGlobalState } from "@/src/app/admin/context/globalProvider";

export default function Home() {
  const { Tools } = useGlobalState();
  const { theme, allTools, closeModal } = useGlobalState();
  
  allTools();
  return <Tools title="All Tools" Tools={Tools} />;
}