// mongodb.ts

import { MongoClient } from 'mongodb';

const uri = process.env.DATABASE_URL;
const dbName = 'mydatabase'; // Replace with your database name

const client = new MongoClient(uri, { useUnifiedTopology: true });

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  }
}

export function getDatabase() {
  return client.db(dbName);
}
