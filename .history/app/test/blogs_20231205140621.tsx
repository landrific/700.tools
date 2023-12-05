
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
      <div className="w-full">

      <div className="container">
      <div className="card dark">
        <img
          src="https://codingyaar.com/wp-content/uploads/chair-image.jpg"
          className="card-img-top"
          alt="..."
        />
        <div className="card-body">
          <div className="text-section">
            <h5 className="card-title">Card title</h5>
            <p className="card-text">
              Some quick example text to build on the card's content.
            </p>
          </div>
          <div className="cta-section">
            <div>$129.00</div>
            <a href="#" className="btn btn-light">
              Buy Now
            </a>
          </div>
        </div>
      </div>
      </div>

        <div className={styles.cardContainer}>
          {posts.length > 0 ? (
            posts.map((product) => (
              <Link key={product.id} href={`/${product.toolName}`}>
                <Card imageSrc={product.imageURL} toolName={product.toolName} slogan={product.slogan} />
              </Link>
            ))
          ) : (
            <div className="no-items-found">
              <img src="/nop.png" height={320} width={320} />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default BlogsPage;
