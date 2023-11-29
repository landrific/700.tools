
import { AuthOptions } from "next-auth";
import NextAuth from "next-auth/next";
import GoogleProvider from "next-auth/providers/google";

export const authOptions: AuthOptions = {
  session: {
    strategy: "jwt",
  },
  
  providers: [
    GoogleProvider({
      clientId:"129091646595-20bk81aqb145a97nvq62tf5evsk2dg4i.apps.googleusercontent.com",
      clientSecret:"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",
      
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      return { ...token, ...user };
    },
    
  },

  pages: {
    signIn: "/signin",
    },
    
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };