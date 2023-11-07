"use client";
// pages/createUser.js
import { useState } from 'react';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default function CreateUser() {
  const [name, setName] = useState('');
  const [toolName, setToolName] = useState('');
  const [email, setEmail] = useState('');
  const [alertMessage, setAlertMessage] = useState(null);

  

  return (
    <div>
      
    </div>
  );
}
