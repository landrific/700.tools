import prisma from '@/src/lib/prisma';
import Chart from './chart';


export default async function PlaygroundPage({ params }: { params: { id: any } }) {
  
  const tools = await prisma.analytics.findMany({
    where: {
      toolUrl: params.id,
    }
  });

  

  return (
    <main className="w-full md:p-3">
            <Chart tool={tools} />
    </main>
  );
}