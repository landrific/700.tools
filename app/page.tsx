"use client";

import Image from "next/image";
import Link from "next/link"
import { allPosts } from "contentlayer/generated"
import { format, parseISO } from "date-fns"
import { ArrowRightIcon } from "lucide-react"
import { NewspaperIcon } from "lucide-react"
import React, { useState, useEffect } from 'react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"

import { Badge } from "@/components/ui/badge"

import { EnvelopeClosedIcon, EnvelopeOpenIcon } from "@radix-ui/react-icons"
 

import { PhoneIcon, AddIcon, WarningIcon } from '@chakra-ui/icons'

import {Chip, Avatar} from "@nextui-org/react";

import { RocketIcon } from "@radix-ui/react-icons"
import "./style.css"
import './ProductCard.css';
import { Inter as FontSans } from "next/font/google"

export const fontSans = FontSans({
  subsets: ["latin"],
  variable: "--font-sans",
})

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/card"



import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button} from "@nextui-org/react";
import {Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Input, useDisclosure} from "@nextui-org/react";


import {MailIcon} from './MailIcon';





const products = [
  {
    id: 1,
    name: 'Landrific Ai',
    type: 'Shopify App',
    promoted: 'yes',
    slogan: 'Sell digital products with 0% fee',
    image: '/logo.png',
    twitter: "isma",
    date: "02/11/2023",
  },
  {
    id: 2,
    name: 'Landrific Ai',
    type: 'SaaS',
    promoted: 'yes',
    slogan: 'get you gpt',
    date: "03/11/2023",
    image:
      'https://cdn.1000.tools/storage/logos/2dtmhfN4NJbHCX7QYcKhMg796CErAVFpzUULH9Uh.png?width=256',
  },
  {
    id: 5,
    name: '5',
    type: 'SaaS',
    promoted: 'no',
    slogan: 'get you gpt',
    date: "25/09/2023", // A newer date
    image:
      'https://cdn.1000.tools/storage/logos/2dtmhfN4NJbHCX7QYcKhMg796CErAVFpzUULH9Uh.png?width=256',
  },
  {
    id: 3,
    name: '3',
    type: 'SaaS',
    promoted: 'no',
    slogan: 'get you gpt',
    date: "29/10/2023",
    image:
      'https://cdn.1000.tools/storage/logos/2dtmhfN4NJbHCX7QYcKhMg796CErAVFpzUULH9Uh.png?width=256',
  },
];


export default function Home() {
  const {isOpen, onOpen, onClose} = useDisclosure();
  const {onOpenChange} = useDisclosure();

  const [backdrop, setBackdrop] = React.useState('opaque')

  const backdrops = ["opaque", "blur", "transparent"];

  const handleOpen = (backdrop: any) => {
    setBackdrop(backdrop)
    onOpen();
  }

  const [selectedKeys, setSelectedKeys] = React.useState(new Set(["text"]));

  const selectedValue = React.useMemo(
    () => Array.from(selectedKeys).join(", ").replaceAll("_", " "),
    [selectedKeys]
  );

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
    setShowFilters(false); // Close the dropdown when an option is selected
  };

  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    setIsLoading(true);

    // Simulate an asynchronous operation (e.g., an API call)
    setTimeout(() => {
      setIsLoading(false);
    }, 30000); // Replace this with your actual async operation
  };

  const [isLoading2, setIsLoading2] = useState(false);

  const handleClick2 = () => {
    setIsLoading2(true);

    // Simulate an asynchronous operation (e.g., an API call)
    setTimeout(() => {
      setIsLoading2(false);
    }, 30000); // Replace this with your actual async operation
  };

  const promotedProducts = products.filter((product) => product.promoted === 'yes');
  const nonPromotedProducts = products.filter((product) => product.promoted !== 'yes');

 
  
  // Sort promotedProducts so that newer dates come first, and then sort them by date
  promotedProducts.sort((a, b) => {
    const dateA = new Date(a.date?.split('/').reverse().join('/'));
    const dateB = new Date(b.date?.split('/').reverse().join('/'));
  
    if (dateA > dateB) {
      return -1; // Sort newer dates first
    } else if (dateA < dateB) {
      return 1;
    } else {
      return 0; // Dates are equal, no change in order
    }
  });
  
 
  

// Sort promotedProducts so that newer dates come first, and then sort them by date
nonPromotedProducts.sort((a, b) => {
  const dateA = new Date(a.date?.split('/').reverse().join('/'));
  const dateB = new Date(b.date?.split('/').reverse().join('/'));

  if (dateA > dateB) {
    return -1; // Sort newer dates first
  } else if (dateA < dateB) {
    return 1;
  } else {
    return 0; // Dates are equal, no change in order
  }
});

  // Combine promoted and non-promoted products
  const sortedProducts = [...promotedProducts, ...nonPromotedProducts];

  const filteredProducts = sortedProducts.filter((product) => {
    const filterMatch =
      selectedFilter === 'All' || product.type === selectedFilter;
  
    const searchMatch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.slogan.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.type.toLowerCase().includes(searchTerm.toLowerCase());
  
    return filterMatch && searchMatch;
  });

  const filterOptions = [
    { value: 'All', label: 'All' },
    { value: 'Products', label: 'Products', icon: '/logo.png' },
    { value: 'SaaS', label: 'SaaS', icon: 'saas-icon.png' },
    { value: 'App', label: 'App', icon: 'app-icon.png' },
    { value: 'Shopify', label: 'Shopify', icon: 'shopify-icon.png' },
    // Add more options as needed
  ];

  
   

  return (
    <>
    <div>

<div className="card-container">

      <div className="product-card-wrapper card">
    <Alert>      
      <RocketIcon className="h-4 w-4" />
      <AlertTitle>Heads up!</AlertTitle>
      <AlertDescription>
      <span className="green-dot"></span>
      <span className="styled-text">Only 700 Spots Remaining</span>
      <br/>
      Your Access to the Ultimate List of 700 Tools. <br/>
      Hand-Selected and Human-Maintained. <p/>
      </AlertDescription>
      </Alert>
    </div>

    <div  className="product-card-wrapper card">
    <Alert >
      
    <div className="buttons space-x-2" >
<Link href={"/tools/create"} >
    <Button radius="full" color="primary"  isLoading={isLoading} onClick={handleClick} >
    {isLoading ? 'Loading...' : <><AddIcon boxSize={10} />Submit Tool</>}
      </Button>
</Link>


      
<Link href={"/subscribe"} >
      <Button onPress={onOpen} radius="full" color="primary"  isLoading={isLoading2} onClick={handleClick2} >
      {isLoading2 ? 'Loading...' : <><EnvelopeClosedIcon /> Subscribe</>}

      </Button>
      </Link>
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
              
                {product.promoted === 'yes' && (
                  <div className="promoted-badge"><Badge>Promoted</Badge></div>
                )} 
                
                <div>
      {products.map((product) => {
        // Parse the product date and current date
        const productDate: any = new Date(product.date);
        const currentDate: any = new Date();
        
        // Calculate the time difference in milliseconds
        const timeDifference = currentDate - productDate;
        
        // Check if the product is promoted and less than 7 days old
        const isNew = product.promoted === 'yes' && timeDifference > 7 * 24 * 60 * 60 * 1000;

        return (
          <div key={product.id}>
            
            
             {isNew &&  (
              <div className="promoted-badge">
              <Chip
                variant="shadow" 
                classNames={{
                  base: "bg-gradient-to-br from-indigo-500 to-pink-500 border-small border-white/50 shadow-pink-500/30",
                  content: "drop-shadow shadow-black text-white",
                }}
              >
                New
              </Chip>
            </div>
            )}
            
          </div>
        );
      })}
    </div>
            
              

                <div className="product-card">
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
        
        
      >
       by <Link href={"https://x.com/"+product.twitter} > @{product.twitter} </Link>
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
