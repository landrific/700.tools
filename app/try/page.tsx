import { getServerSession } from 'next-auth'
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { LoginButton, LogoutButton } from '../../app/auth'
import { User } from '../../app/user'
import { register } from '@/lib/register'

import { PrismaClient } from '@prisma/client';

import { isAdm } from '@/lib/register'
import Link from 'next/link'
import { redirect } from 'next/navigation';
import { Header } from '@/components/header2'
import App from '../../app/admins'

import Image from 'next/image'
import Home from '../page'
const prisma = new PrismaClient();



export default async function ADMIN() {
  const session = await getServerSession(authOptions)

  
  const user = session?.user || {};

  
  const adm = await isAdm();
  
  let isADMIN: boolean;

  if (adm === 'ADMIN') {
    isADMIN = true;
  } else {
    isADMIN = false;
  }
  if (user.email) {
    const dbUser = await prisma.users.findUnique({
      where: {
        email: user.email,
      },

      
    });
    

    
    
  }

  let itsADMINS;

  const ismail = "digi.vcc@gmail.com"
  const jihan = "hamza.jerfawii@gmail.com"

  if (user.email === ismail || user.email === jihan) {
  itsADMINS = "ADMIN";
  } else {
    itsADMINS = "USER";
  }
  

  register(user.name, user.email, user.image, itsADMINS);
  
  

  return (
    <main>
      <Header />
      {isADMIN ? (
        <App />
      
      ) : null}

      
      {session ? <LogoutButton /> : <LoginButton />} 
      {}
      <h2>Server Session</h2>
      <pre>{JSON.stringify(session)}</pre>
      <img src={user.image +''} height={60} width={60} alt='user' />
      
    </main>
  )
}
