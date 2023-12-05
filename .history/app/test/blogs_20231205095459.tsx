
import prismadb from '@/lib/prismadb';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';

import styles from './CardLayout.module.css';


import { Chip } from "@nextui-org/react";
import formatDate from './formatDate';

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

interface CardProps {
  imageSrc: string;
  title: string;
  slogan: string;
}

const Card: React.FC<CardProps> = ({ imageSrc, title, slogan }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardContent}>
        <img src={imageSrc} alt={title} className={styles.cardImage} />
        <div className={styles.textContainer}>
          <h2>{title}</h2>
          <p>{slogan}</p>
        </div>
      </div>
    </div>
  );
};


const BlogsPage = async () => {
  
  
  const posts = await prismadb.tools.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    
  });

  

  return (
    <div className='w-full'>
    
    <div className={styles.cardContainer}>
      <Card
        imageSrc="https://files.edgestore.dev/dj91o4gftcadelix/myPublicImages/_public/post/3f8d7e9b-83d5-43c7-b24d-e7873c2df4c3.gif"
        title="Card 1"
        slogan="Slogan for card 1..."
      />
      <Card
        imageSrc="https://files.edgestore.dev/dj91o4gftcadelix/myPublicImages/_public/post/3f8d7e9b-83d5-43c7-b24d-e7873c2df4c3.gif"
        title="Card 2"
        slogan="Slogan for card 2..."
      />
    </div>

    

    </div>
  );
};

export default BlogsPage;
