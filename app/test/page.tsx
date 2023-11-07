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

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await prisma.user.create({
        data: {
          name,
          toolName,
          email,
        },
      });
      setAlertMessage(`User created: ${user.name}`);
    } catch (error) {
      setAlertMessage('Error creating user. Please try again.');
      console.error('Error creating user:', error);
    }
  };

  return (
    <div>
      <h1>Create User</h1>
      {alertMessage && (
        <div className={alertMessage.includes('Error') ? 'error-alert' : 'success-alert'}>
          {alertMessage}
        </div>
      )}
      <form onSubmit={handleFormSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Tool Name"
          value={toolName}
          onChange={(e) => setToolName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit">Create User</button>
      </form>
    </div>
  );
}
