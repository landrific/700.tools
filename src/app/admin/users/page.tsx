
import React from "react";

import prisma from "@/lib/prisma";
import Subs from "./subs";



async function Page() {

  const subs = await prisma.users.findMany();
 

  return (
   
  <Subs users={subs} />

  

  );
}





export default Page;
