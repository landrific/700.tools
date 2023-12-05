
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
    
  

      <div style={{width:'100%'}}>

        <div className="card-container">
         
          <div className="product-card-wrapper card">
            <Alert>
              <RocketIcon className="w-4 h-4" />
              <AlertTitle>Heads up!</AlertTitle>
              <AlertDescription>
                {spots_left > 0 ? <>
                  <span className="green-dot"></span>
                </> : <>
                  <span className="red-dot"></span>
                </>
                }
                

                <span className="styled-text">Only {spots_left >= 0 ? spots_left : "0"} Spots Remaining</span>
                <br />
                Your Access to the Ultimate List of 700 Tools. <br />
                Hand-Selected and Human-Maintained. <p />
              </AlertDescription>
            </Alert>


          </div>


          
<div className="product-card-wrapper card">
           
<Alert style={{paddingTop:'50px'}}>
              <div className="space-x-2">
                <Link href="/create">
                  <Button
                    radius="full"
                    style={{ backgroundColor: '#2589c5', color: 'white' }}

                    onClick={handleClick}

                  >
                    <AddIcon boxSize={10} />Submit Tool
                  </Button>
                </Link>


                <Button onPress={onOpen}
                  radius="full"

                  style={{ backgroundColor: '#2589c5', color: 'white' }}

                  onClick={handleClick2}

                >
                  <EmailIcon boxSize={10} />Subscribe
                </Button>

                

              <Modal
                backdrop="blur" isOpen={isOpen} onClose={onClose}
                placement="top-center"
              >
                <ModalContent>
                  {(onClose) => (
                    <>
                      <ModalHeader>Discover More, Subscribe Now</ModalHeader>
                      <ModalBody style={{ marginBottom: '10px' }}>

                        <SignUpFormReact />
                      </ModalBody>

                    </>
                  )}
                </ModalContent>
              </Modal>

</div>


</Alert>
          </div>


        </div>




        <div className="search-bar">
        <input
          type="text"
          placeholder="Search..."
         
          value={searchTerm}
          onChange={handleSearch}
        />
      </div>


        <div className="card-container">


        {posts.length > 0 ? (
          posts.map((product) => (
              <Link className="card" key={product.id} href={`/${product.id}`}>
                <div className="product-card-wrapper">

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
                      src={product.image}
                      alt={product.name}
                      height={80}
                      width={80}
                    />
                    <div className="card-content">
                      <h2 className="product-title">{product.name}</h2>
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
