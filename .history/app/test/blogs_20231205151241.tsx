
import prismadb from '@/lib/prismadb';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';

import styles from './CardLayout.module.css';

import { Chip } from "@nextui-org/react";
import formatDate from './formatDate';
import "../style.css"
import '../ProductCard.css';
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
    <div className="card-container">
    {posts.length > 0 ? (
  posts.map((product) => (
         <div className="product-card-wrapper card">

<div className="promoted-badge">
                {differenceInDays(new Date(), parse(product.date, 'dd/MM/yyyy', new Date())) < 3 ? (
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

                  {product.promoted === 'yes' ? (
                    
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
