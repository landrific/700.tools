import NextAuth, { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";

const authOptions: NextAuthOptions = {
  // Configure one or more authentication providers
  providers: [
   
    GoogleProvider({
      clientId:"129091646595-20bk81aqb145a97nvq62tf5evsk2dg4i.apps.googleusercontent.com",
      clientSecret:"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",
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET as string,
  pages: {
    signIn: "/signin",
    },
};


const handler = NextAuth(authOptions);

export { handler as GET, handler as POST, authOptions };