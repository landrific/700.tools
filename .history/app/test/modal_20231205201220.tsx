"use client"

import React, { useState } from "react";
import { Input } from "@nextui-org/react";
import { Search } from "lucide-react";

export function AppSub({ onChange }) {
  const [test, setTest] = useState("");

  const handleChange = (event:any) => {
    const value = event.target.value;
    setTest(value);
    onChange(value);
  };

  return (
    <div style={{ marginBottom: '10px' }}>
      <Input
        type="text"
        placeholder="Search..."
        value={test}
        onChange={handleChange}
        startContent={<Search className="text-2xl text-default-400 pointer-events-none flex-shrink-0" />}
      />
    </div>
  );
}
