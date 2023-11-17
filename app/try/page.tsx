import { getServerSession } from 'next-auth'
import { authOptions } from '../api/auth/[...nextauth]/route'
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
 

  return (
    <main>
      <Header />
      
      
    </main>
  )
}
