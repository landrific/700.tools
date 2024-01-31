"use client";
import React from "react";
import { useGlobalState } from "@/app/admin/context/globalProvider";
import Tools from "../Components/Tools/Tools";

function Page() {
  const { importantTools } = useGlobalState();
  return <Tools title="Rejected Tools" Tools={importantTools} />;
}

export default Page;
