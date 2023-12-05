
import prismadb from '@/lib/prismadb';
import Link from 'next/link';
import { differenceInDays, parse } from 'date-fns';

import styles from './CardLayout.module.css';

import { Chip } from "@nextui-org/react";
import formatDate from './formatDate';
import { Card, CardHeader, CardBody, CardFooter } from '@chakra-ui/react'

import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"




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

<Card
  direction={{ base: 'column', sm: 'row' }}
  overflow='hidden'
  variant='outline'
>
  <Image
    objectFit='cover'
    maxW={{ base: '100%', sm: '200px' }}
    src='https://images.unsplash.com/photo-1667489022797-ab608913feeb?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxlZGl0b3JpYWwtZmVlZHw5fHx8ZW58MHx8fHw%3D&auto=format&fit=crop&w=800&q=60'
    alt='Caffe Latte'
  />

  <Stack>
    <CardBody>
      <Heading size='md'>The perfect latte</Heading>

      <Text py='2'>
        Caffè latte is a coffee beverage of Italian origin made with espresso
        and steamed milk.
      </Text>
    </CardBody>

    <CardFooter>
      <Button variant='solid' colorScheme='blue'>
        Buy Latte
      </Button>
    </CardFooter>
  </Stack>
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
