"use client"

import React, { useState } from "react";
import {Input} from "@nextui-org/react";
import { Search } from "lucide-react";
export function AppSub() {
  const [test, setTest] = useState("");

  const handleChange = (event: any) => {
    setTest(event.target.value);
  };

  return (
    <>
        <Input
      isClearable
      type="email"
      label="Email"
      variant="bordered"
      placeholder="Enter your email"
      defaultValue="junior@nextui.org"
      onClear={() => console.log("input cleared")}
      className="max-w-xs"
    />
      
      {test}
    </>
  );
}
