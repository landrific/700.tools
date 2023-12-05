// pages/index.tsx
import { useState, useEffect } from 'react';
import { PrismaClient } from '@prisma/client';

const Home: React.FC = () => {
  const [recordCount, setRecordCount] = useState<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const prisma = new PrismaClient();

      try {
        const count = await prisma.tools.count(); // Replace 'yourModel' with your actual Prisma model
        setRecordCount(count);
      } finally {
        await prisma.$disconnect();
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>Record Count: {recordCount !== null ? recordCount : 'Loading...'}</h1>
    </div>
  );
};

export default Home;
