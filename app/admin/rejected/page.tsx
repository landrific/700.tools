"use client";
import React from "react";
import { useGlobalState } from "@/app/context/globalProvider";
import Tools from "../Components/Tools/Tools";

function Page() {
  const { importantTools } = useGlobalState();
  return <Tools title="Rejected Tools" Tools={importantTools} />;
}

export default Page;
