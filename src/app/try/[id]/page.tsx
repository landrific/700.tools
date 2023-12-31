
import Chart from "./chart";
import prisma from "@/src/lib/prisma";

import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

export const metadata = {
  title: "Analytics - 700.tools",
  description: "Full Analytics",
};

export default async function PlaygroundPage({ params }: { params: { id: any } }) {
  const session = await getServerSession(authOptions);

  const user = session?.user || {};

  const analytics  = await prisma.analytics.findMany({
    where: {Owner: user.email},
  })
  


  return (
    <main className="w-full md:p-3">
      
            <Chart tool={analytics} />
    </main>
  );
}

