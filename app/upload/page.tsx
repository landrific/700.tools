"use client";

// components/UserForm.tsx

import { useState } from 'react';
import { connectToMongoDB, getDatabase } from '../mongodb';

const UserForm: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSaveUser = async () => {
    try {
      await connectToMongoDB();
      const db = getDatabase();
      const usersCollection = db.collection('users');

      const user = {
        name,
        email,
      };

      await usersCollection.insertOne(user);
      console.log('User saved to MongoDB');
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleSaveUser}>Save User</button>
    </div>
  );
};

export default UserForm;
