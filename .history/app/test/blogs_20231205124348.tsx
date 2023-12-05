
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


const Card: React.FC<CardProps> = ({ imageSrc, title, slogan }) => (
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

const BlogsPage = async () => {
  
  
  const posts = await prismadb.tools.findMany({
    orderBy: {
      createdAt: 'desc',
    },
    
  });

  

  return (
    <>
     <div className={"w-full"+styles.cardContainer}>
    <Card
      imageSrc="url-to-image-1.jpg"
      title="Card 1"
      slogan="Slogan for card 1..."
    />
    <Card
      imageSrc="url-to-image-2.jpg"
      title="Card 2"
      slogan="Slogan for card 2..."
    />
  </div>
  

      <div className='w-full'>

        
        <div >


        {posts.length > 0 ? (
  posts.map((product) => (
    <div className={styles.cardContainer} >
      <Link  key={product.id} href={`/${product.toolName}`}>
        <div className={styles.card}>

        <div className="promoted-badge">
        {differenceInDays(new Date(), formatDate(product.createdAt) ) < 3 ? (
            <Chip
            size="sm"
              variant="shadow"
              classNames={{
                base: "bg-gradient-to-br from-indigo-500 to-pink-500 border-small border-white/50 shadow-pink-500/30",
                content: "drop-shadow shadow-black text-white",
              }}
            >
              New
            </Chip>
          ) : null} 

          {product.isPromoted ? (
            
              <Chip size="sm" >Ad</Chip>
            

          ): null}

          <div>
          </div>


          </div>



          <div className="products">
            <img
              src={product.imageURL+""}
              alt={product.toolName}
              height={80}
              width={80}
            />
            <div className="card-content">
              <h2 className="product-title">{product.toolName}</h2>
              {product.twitter ? (
                <div className="flex gap-4">
                  <Chip
                    variant="flat"

                    size="sm"
                  >

                    <Link href={"https://x.com/" + product.twitter} target="_blank" > @{product.twitter} </Link>
                  </Chip>

                </div>

              ) : null
              }
              <p className="product-slogan">{product.slogan}</p>

            </div>
          </div>
        </div>
      </Link>
     </div>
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
