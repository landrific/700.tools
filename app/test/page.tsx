"use client"

import React from "react";
import {Input} from "@nextui-org/react";

import { register } from "@/lib/register";

export default async function App() {
  const [value, setValue] = React.useState("");



 await register();

  return (
    <div className="w-full flex flex-col gap-2 max-w-[240px]">
      <Input
        label="Email"
        placeholder="Enter your email"
        value={value}
        onValueChange={setValue}
      />
      <p  className="text-default-500 text-small">Input value: {value}</p>
    </div>
  );
}
