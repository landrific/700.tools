
import prismadb from '@/lib/prismadb';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';

import styles from './CardLayout.module.css';

import { Chip } from "@nextui-org/react";
import formatDate from './formatDate';

import BorderedDiv from './BorderedDiv';

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

interface CardProps {
  imageSrc: any;
  toolName: any;
  slogan: any;
}


const Card: React.FC<CardProps> = ({ imageSrc, toolName, slogan }) => (
  <div className={styles.card}>
    <div className={styles.cardContent}>
      <img src={imageSrc} alt={toolName} className={styles.cardImage} />
      <div className={styles.textContainer}>
        <h2>h{toolName}</h2>
        <p>{slogan}</p>
      </div>
    </div>
  </div>
);

const BlogsPage = async () => {
  
  
  const posts = await prismadb.tools.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
    
  });

  

  return (
    <>
    
  

      <div className='w-full'>

      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <BorderedDiv
        imageUrl="path/to/your/image.jpg"
        title="Your Title"
        slogan="Your Slogan Here"
      />
    </div>

      </div>

    </>
  );
};

export default BlogsPage;
