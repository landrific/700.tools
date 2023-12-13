'use client'

import { signIn, signOut } from 'next-auth/react'

import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@nextui-org/react";

export const LoginButton = () => {
  return <p style={{cursor: 'pointer'}} onClick={() => signIn()}>Login</p>
}

export const SignupButton = () => {
  return <Button onClick={() => signIn()} variant="flat" radius="full" className="text-white shadow-lg bg-gradient-to-tr from-pink-500 to-yellow-500">
  Get Started
</Button>

}

<span>Log out</span>
export const LogoutButton = () => {
  return <span onClick={() => signOut()}>Log out</span>
}
