// pages/index.tsx
import { PrismaClient } from '@prisma/client';
import { GetStaticProps } from 'next';

interface HomeProps {
  recordCount: number;
}

const Home: React.FC<HomeProps> = ({ recordCount }) => {
  return (
    <div>
      <h1>Record Count: {recordCount}</h1>
    </div>
  );
};

export const getStaticProps: GetStaticProps<HomeProps> = async () => {
  const prisma = new PrismaClient();

  try {
    const recordCount = await prisma.tools.count(); // Replace 'yourModel' with your actual Prisma model
    return {
      props: {
        recordCount,
      },
    };
  } finally {
    await prisma.$disconnect();
  }
};

export default Home;
