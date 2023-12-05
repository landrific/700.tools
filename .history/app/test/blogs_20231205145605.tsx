
import prismadb from '@/lib/prismadb';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';

import styles from './CardLayout.module.css';

import { Chip } from "@nextui-org/react";
import formatDate from './formatDate';

import HorizontalProductCard from './HorizontalProductCard';


import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

const BlogsPage = async () => {
  
  
  const posts = await prismadb.tools.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    
  });

  

  return (
    <>
    <div className='w-full'>
    <div className="cardContainer">
        <HorizontalProductCard
          imageUrl="https://example.com/product1-image.jpg"
          productName="Product 1"
          price={19.99}
        />
        <HorizontalProductCard
          imageUrl="https://example.com/product2-image.jpg"
          productName="Product 2"
          price={29.99}
        />
        {/* Add more product cards as needed */}
      </div>

    </div>

    </>
  );
};

export default BlogsPage;
