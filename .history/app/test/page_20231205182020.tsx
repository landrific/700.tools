
import BlogsPage from "./blogs";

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


const BlogsPage1 = async () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('All');
  
  const counts = await prismadb.tools.count({
    where: {
      isAccepted: true,
    }
    
  });

  const spots_left = 700 - counts;

 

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

           

          >
            <AddIcon boxSize={10} />Submit Tool
          </Button>
        </Link>


        <Button onPress={onOpen}
          radius="full"

          style={{ backgroundColor: '#2589c5', color: 'white' }}

          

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

    <BlogsPage />

    </div>
    </>
    
  );
};

export default BlogsPage1;
