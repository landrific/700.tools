"use client"

// pages/index.tsx
import { useState } from 'react';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function createUser(email: string) {
  const existingUser = await prisma.users.findUnique({
    where: { id: 1 },
  });

  if (existingUser) {
    // User with the given email already exists, you can handle this case as needed.
    console.log('User already exists:', existingUser);
    return existingUser;
  }

  const newUser = await prisma.users.create({
    data: { name: email, email: email, toolName: email },
  });

  return newUser;
}

export default function Home() {
  const [email, setEmail] = useState('');
  const [createdUser, setCreatedUser] = useState(null);

  const handleCreateUser = async () => {
    try {
      const newUser = await createUser(email);
      setCreatedUser(newUser);
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  // Fetch user data based on email
  const handleFetchUser = async () => {
    try {
      const existingUser = await prisma.users.findUnique({
        where: { name: 1 },
      });

      if (existingUser) {
        console.log('User found:', existingUser);
        setCreatedUser(existingUser);
      } else {
        console.log('User not found.');
      }
    } catch (error) {
      console.error('Error fetching user:', error);
    }
  };

  return (
    <div>
      <h1>Store and Fetch Email in Database</h1>
      <label>
        Email:
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <button onClick={handleCreateUser}>Create User</button>
      <button onClick={handleFetchUser}>Fetch User</button>

      {createdUser && (
        <div>
          <h2>User Details</h2>
          <p>Email: {createdUser.name}</p>
          <p>ID: {createdUser.id}</p>
        </div>
      )}
    </div>
  );
}
