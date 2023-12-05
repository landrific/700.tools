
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
import React from "react";
import {Card, CardHeader, CardBody, CardFooter, Divider, Image} from "@nextui-org/react";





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
      <div className={styles.cardContainer}>
      {posts.length > 0 ? (
  posts.map((product) => (

 
     
    <Link  key={product.id} href={`/${product.toolName}`}>

<Card className="max-w-[400px]">
      <CardHeader className="flex gap-3">
        <Image
          alt="nextui logo"
          height={40}
          radius="sm"
          src="https://avatars.githubusercontent.com/u/86160567?s=200&v=4"
          width={40}
        />
        <div className="flex flex-col">
          <p className="text-md">NextUI</p>
          <p className="text-small text-default-500">nextui.org</p>
        </div>
      </CardHeader>
      <Divider/>
      <CardBody>
        <p>Make beautiful websites regardless of your design experience.</p>
      </CardBody>
      <Divider/>
      <CardFooter>
        <Link
          isExternal
          showAnchorIcon
          href="https://github.com/nextui-org/nextui"
        >
          Visit source code on GitHub.
        </Link>
      </CardFooter>
    </Card>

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
