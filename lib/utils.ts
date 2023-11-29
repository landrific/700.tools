import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
 
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// lib/utils
import { PrismaClient } from "@prisma/client" 

const prisma = new PrismaClient()
export const createUser = async (email, name) => {
  try {
    const user = await prisma.users.create({
      data: {
        email,
        name,
        
      },
    });
    console.log('User created:', user);
  } catch (error) {
    console.error('Error creating user:', error);
  }
}

export const fetchUserWithEmail = async (email) => {
  return await prisma.users.findUnique({
     where: { email }
  })
}