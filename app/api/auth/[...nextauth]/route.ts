
import { compare } from 'bcrypt'

import CredentialsProvider from 'next-auth/providers/credentials'

import { use } from 'react';

import prisma from "@/lib/prisma";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { AuthOptions } from "next-auth";
import NextAuth from "next-auth/next";
import GoogleProvider from "next-auth/providers/google";
import { register } from '@/lib/register';
import { RedirectType, redirect } from 'next/navigation';



export const authOptions: AuthOptions = {
  session: {
    strategy: "jwt",
  },
  
 

  providers: [
   
    GoogleProvider({
      clientId: "129091646595-20bk81aqb145a97nvq62tf5evsk2dg4i.apps.googleusercontent.com",
      clientSecret: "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",
     
      }),
   
  ],
  callbacks: {
    session: ({ session, token }) => {
      
      console.log('Session Callback', { session, token })
      return {
        ...session,
        user: {
          ...session.user,
          id: token.id,
          randomKey: token.randomKey
        }
      }
    },
    
    jwt: ({ token, user }) => {
      console.log('JWT Callback', { token, user })
      if (user) {
        const u = user as unknown as any
        return {
          ...token,
          id: u.id,
          randomKey: u.randomKey
        }
      }
      return token
    }
  }
  
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
