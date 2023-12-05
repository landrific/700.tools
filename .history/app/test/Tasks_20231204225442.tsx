"use client";

import Image from "next/image";
import Link from "next/link"
import prismadb from '@/lib/prismadb';

import { Label } from "@/components/ui/label"
import React, { useState, useEffect } from 'react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"


import { Badge } from "@/components/ui/badge"

import { EnvelopeClosedIcon, EnvelopeOpenIcon } from "@radix-ui/react-icons"

import {Card, CardBody} from "@nextui-org/react";
import { PhoneIcon, AddIcon, WarningIcon, EmailIcon } from '@chakra-ui/icons'

import { Chip } from "@nextui-org/react";

import { RocketIcon } from "@radix-ui/react-icons"
import "./style.css"
import './ProductCard.css';
import { Inter as FontSans } from "next/font/google"

import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button, useDisclosure, Checkbox, Input } from "@nextui-org/react";
import {Select, SelectItem} from "@nextui-org/react";


import { SignUpFormReact } from "@/components/newsletter";

import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem} from "@nextui-org/react";

import { differenceInDays, parse } from 'date-fns';
import { getServerSession } from 'next-auth'


const products = [
  {
    id: 10,
    name: 'Landrific Ai',
    type: 'Shopify App',
    promoted: 'yes',
    slogan: 'Sell digital products with 0% fee',
    image: '/logo.png',
    twitter: "isma",
    date: "20/11/2023",
  },
  {
    id: 2,
    name: 'Landrific Ai',
    type: 'SaaS',
    promoted: 'yes',
    slogan: 'get you gpt',
    date: "27/11/2023",
    image:
      'https://cdn.1000.tools/logos/jhVhRIqFlla9K3fkZ00jt3Utov8EM6rLlpEDakjw.png?width=128',
  },
  {
    id: 5,
    name: '5',
    type: 'SaaS',
    promoted: 'no',
    slogan: 'get you gpt',
    date: "25/09/2023", // A newer date
    image:
      'https://cdn.1000.tools/logos/3trUPnL62KdH2rQb3eQhF1ngnFdpH1LBxxzGfO5Q.png?width=128',
  },
  {
    id: 3,
    name: '3',
    type: 'SaaS',
    promoted: 'no',
    slogan: 'get you gpt',
    date: "16/11/2023",
    image:
      'https://cdn.1000.tools/storage/logos/2dtmhfN4NJbHCX7QYcKhMg796CErAVFpzUULH9Uh.png?width=256',
  },
  

  {
    id: 4,
    name: 'lakhr',
    type: 'SaaS',
    promoted: 'yes',
    slogan: 'get you gpt',
    twitter: 'ismail',
    date: "29/11/2023",
    image:
      'https://cdn.1000.tools/logos/4jISM3FqecfKFkEQZEWHQwojt9dl2XUz2K6tWnrd.png?width=128',
  },
];


// Function to shuffle an array
function shuffleArray(array: any) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

interface Props {
  title: string;
  
  tasks: any[];
}

function Tasks({ title, tasks }: Props) {
  

  const { isOpen, onOpen, onClose } = useDisclosure();

  const [products, setProducts] = React.useState([]);
  useEffect(() => {
    const fetchTools = async () => {
      try {
        const posts = await prismadb.tools.findMany({
          where: {
            isActive: true,
          },
        });

        setProducts(posts);
      } catch (error) {
        console.error('Error fetching tools:', error);
      }
    };

    fetchTools();
  }, []); // Run once on component mount

  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');

  const handleSearch = (event: any) => {
    setSearchTerm(event.target.value);
  };

  const handleToggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const handleFilterChange = (value: any) => {
    setSelectedFilter(value);
    setSearchTerm(''); // Clear the search term when a filter is selected
    setShowFilters(false); // Close the dropdown when an option is selected
  };

  const [Loading, setLoading] = useState(false);


  const handleClick = () => {
    setLoading(true);

    // Simulate an asynchronous operation (e.g., an API call)
    setTimeout(() => {
      setLoading(false);
    }, 20000); // Replace this with your actual async operation
  };

  const [isLoading2, setIsLoading2] = useState(false);

  const handleClick2 = () => {
    setIsLoading2(true);

    // Simulate an asynchronous operation (e.g., an API call)
    setTimeout(() => {
      setIsLoading2(false);
    }, 30000); // Replace this with your actual async operation
  };

    // Separate promoted and non-promoted products
    const promotedProducts = products.filter((product) => product.promoted === 'yes');
    const nonPromotedProducts = products.filter((product) => product.promoted !== 'yes');
  
    // Sort promoted products by date
const sortedPromotedProducts = promotedProducts
.map((product, index) => ({ ...product, index })) // Add index for stable sort
.sort((a, b) => {
  const dateA = new Date(a.date);
  const dateB = new Date(b.date);


  // Sort by date in descending order
  if (dateA > dateB) return -1;
  if (dateA < dateB) return 1;

  // If dates are equal, use the product index for stability
  return a.index - b.index;
})
.map(({ index, ...rest }) => rest); // Remove the index property from the result

// Now sortedPromotedProducts contains items sorted by date in descending order

    // Filter non-promoted products with a date less than 3 days
    const newNonPromotedProducts = nonPromotedProducts.filter(
      (product) => differenceInDays(new Date(), parse(product.date, 'dd/MM/yyyy', new Date())) < 3
    );
  
   // Sort the new non-promoted products by date
const sortedNewNonPromotedProducts = newNonPromotedProducts
.map((product, index) => ({ ...product, index })) // Add index for stable sort
.sort((a, b) => {
  const dateA = new Date(a.date);
  const dateB = new Date(b.date);

  

  // Sort by date in descending order
  if (dateA > dateB) return -1;
  if (dateA < dateB) return 1;

  // If dates are equal, use the product index for stability
  return a.index - b.index;
})
.map(({ index, ...rest }) => rest); // Remove the index property from the result

// Now sortedNewNonPromotedProducts contains items sorted by date in descending order

  
    // Shuffle older non-promoted products
    const shuffledOldNonPromotedProducts = shuffleArray(
      nonPromotedProducts.filter(
        (product) => differenceInDays(new Date(), parse(product.date, 'dd/MM/yyyy', new Date())) >= 3
      )
    );
  
    // Concatenate promoted, new non-promoted, and shuffled old non-promoted products
    const finalProducts = [...sortedPromotedProducts, ...sortedNewNonPromotedProducts, ...shuffledOldNonPromotedProducts];
  
 

  

 // Filter products based on type and/or search term
 const filteredProducts = finalProducts.filter((product) => {
  const typeMatch = selectedFilter === 'All' || product.type === selectedFilter;
  const searchMatch =
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.slogan.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.type.toLowerCase().includes(searchTerm.toLowerCase());
  return typeMatch && searchMatch;
});

  const filterOptions = [
    { value: 'All', label: 'All' },
    { value: 'Products', label: 'Products', icon: '/logo.png' },
    { value: 'SaaS', label: 'SaaS', icon: 'saas-icon.png' },
    { value: 'App', label: 'App', icon: 'app-icon.png' },
    { value: 'Shopify', label: 'Shopify', icon: 'shopify-icon.png' },
    // Add more options as needed
  ];

 
const spots_left = 700 - finalProducts.length;

const [selectedKeys, setSelectedKeys] = React.useState(new Set([]));

const selectedValue = React.useMemo(
  () => Array.from(selectedKeys).join(", ").replaceAll("_", " "),
  [selectedKeys]
);
  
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


        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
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
  )
}


export default Tasks;
