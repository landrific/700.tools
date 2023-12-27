
import Chart from './chart';
import prisma from '@/src/lib/prisma';

export default async function PlaygroundPage({ params }: { params: { id: any } }) {

  const tool = await prisma.tools.findUnique({
    where: {
      toolUrl: params.id,
    }
  })
  return (
    <main className="w-full">
      
      <Chart tool={tool} />
    </main>
  );
}