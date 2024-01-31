import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth';


export default async function App() {

  const session = await getServerSession(authOptions);

  const user = session?.user || {};

  


  const users = await prisma.users.findUnique({
    where: {
      email: user.email || '',
    },
  });

  if (!users) {
    console.error('users not found.');
    return;
  }

  const toolsData = Array.from({ length: 700 }, (_, i) => ({
    Owner: user.email || '',
    toolName: `Tool ${i + 1}`,
    toolUrl: `${i + 1}`,
    views: 0,
    Clicks: 0,
    slogan: `Slogan ${i + 1}`,
    imageURL: `https://res.cloudinary.com/dixvmany2/image/upload/v1704845812/yg8hgii1ffhmhqqzt6cs.png`,
    description: `Description ${i + 1}`,
    twitter: `tool${i + 1}`,
    website: `${user.email}${i + 1}.com`,
    category: `Category ${i + 1}`,
    reffer: `Referral ${i + 1}`,
    acceptedBy: `AcceptedBy ${i + 1}`,
    isVerified: false,
    isPromoted: false,
    endsPromoted: new Date(),
    isAccepted: true,
    isRejected: false,
    paidTo: '2024-02-06T22:56:11.132Z',
  }));

  await prisma.tools.createMany({
    data: toolsData,
    skipDuplicates: true, // This will skip any duplicates based on unique constraints
  });

  //await prisma.tools.deleteMany();

  return (
    <>
    yyy
    </>
  )
}