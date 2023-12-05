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
          
          placeholder="you@example.com"
          value={test}
          onChange={handleChange}
          onClear={() => console.log("input cleared")}
          startContent={
            <Search className="text-2xl text-default-400 pointer-events-none flex-shrink-0" />
          }
        />
      
      {test}
    </>
  );
}
