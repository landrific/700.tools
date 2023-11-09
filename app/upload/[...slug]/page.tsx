"use client";

import React, { useState } from 'react';
import { PrismaClient } from '@prisma/client';
import { useRouter } from 'next/router'; 
import { Input } from '@nextui-org/react';
const prisma = new PrismaClient();

function DisplayUsers() {
  const [email, setEmail] = useState('');
  const router = useRouter();

  const handleBtn = async () => {
    try {
      // Update the state with the input value
      setEmail(email);

      // Check if the user already exists
      const existingUser = await prisma.users.findUnique({
        where: { toolName: email },
      });

      if (existingUser) {
        // If user exists, update the data
        await prisma.users.update({
          where: { toolName: email },
          data: { name: email, email: email, toolName: email },
        });
      } else {
        // If user doesn't exist, create a new user
        await prisma.users.create({
          data: { name: email, email: email, toolName: email },
        });
      }

      // Optional: Redirect to another page after storing data
      router.push('/success'); // Update the route accordingly
    } catch (error) {
      console.error('Error storing data:', error);
      // Handle the error as needed
    }
  };

  return (
    <>
      <Input
        type='text'
        name='email'
        key={email}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button key={email} onClick={handleBtn}>SIGN UP</button>
    </>
  );
}

export default DisplayUsers;
