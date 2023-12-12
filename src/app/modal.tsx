"use client"

import React, { useState } from "react";
import {Input} from "@nextui-org/react";
import { Search } from "lucide-react";
export function AppSub() {
  const [test, setTest] = React.useState("");

  const handleChange = (event: any) => {
    setTest(event.target.value);
  };

  return (
    <div style={{marginBottom:'10px'}}>
    <Input
          type="text"
          placeholder="Search..."
          value={test}
          onChange={handleChange}
          
          startContent={
            <Search className="flex-shrink-0 text-2xl pointer-events-none text-default-400" />
          }
        />

        {test}
    
    </div>
  );
}
