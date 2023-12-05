"use client"

import React, { useEffect } from "react";

export function AppSub() {
   const [test, setTest] = React.useState("");

   

  return (
    <>
<input value={test} name="test" />
    </>
  );
}
