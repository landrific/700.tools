



import GoogleProvider from "next-auth/providers/google";
import NextAuth, { AuthOptions } from "next-auth";

import type { NextAuthOptions } from "next-auth";
export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  
 

  providers: [
   
    GoogleProvider({
      clientId: "129091646595-20bk81aqb145a97nvq62tf5evsk2dg4i.apps.googleusercontent.com",
      clientSecret: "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",
     
      }),
   
  ],

  pages: {
    signIn: "/signin",
    },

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
