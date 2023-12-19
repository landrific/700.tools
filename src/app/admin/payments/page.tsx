
import React from "react";

import prisma from "@/src/lib/prisma";
import Subs from "./subs";

async function Page() {

  const subs = await prisma.subscription.findMany();

  return <Subs subscriptions={subs} />;
}

export default Page;
