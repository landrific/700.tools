"use client";

import React, { useEffect, useState } from 'react';
import { PrismaClient } from '@prisma/client';
import { useRouter } from 'next/router'; 
import { Input } from '@nextui-org/react';
import Router from 'next/router';
const prisma = new PrismaClient();


async function DisplayUsers() {
  const [email, setEmail] = useState('');
  


  const handleBtn = async () => {
   
      

      // Check if the user already exists
      const existingUser = await prisma.users.findUnique({
        where: { id: 1 },
      });

      if (existingUser) {
        // If user exists, update the data
        await prisma.users.update({
          where: { id: 1 },
          data: { name: "email", email: "email", toolName: "email" },
        });
        alert('done');
      } else {
        // If user doesn't exist, create a new user
        await prisma.users.create({
          data: { name: "email", "email": "email", toolName: "email" },
        });
        alert('no');
      }
alert('hee')
      
   
  };

  
  

  return (
    <>
    
      <Input
        type='text'
        name='email'
        
        
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleBtn}>SIGN UP</button>
    </>
  );
}

export default DisplayUsers;
