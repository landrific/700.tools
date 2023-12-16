'use client'

import { signIn, signOut } from 'next-auth/react'

import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@nextui-org/react";
import { Sparkles } from 'lucide-react';

export const LoginButton = () => {
  return <p style={{cursor: 'pointer'}} onClick={() => signIn()}>Login</p>
}

export const SignupButton = () => {
  return <Button size='md' onClick={() => window.location.href = ("/add")} variant="flat" radius="full" className="text-white shadow-lg bg-gradient-to-tr from-pink-500 to-blue-500">
  Get Started <Sparkles size={20} />
</Button>

}

<span>Log out</span>
export const LogoutButton = () => {
  return <span onClick={() => signOut()}>Log out</span>
}
