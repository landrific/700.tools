"use client"

import React, { useState } from "react";

export function AppSub() {
  const [test, setTest] = useState("");

  const handleChange = (event: any) => {
    setTest(event.target.value);
  };

  return (
    <>
      <input value={test} name="test" onChange={handleChange} />
      {test}
    </>
  );
}
