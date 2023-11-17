'use client'

import { signIn, signOut } from 'next-auth/react'

import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Link, Button} from "@nextui-org/react";

export const LoginButton = () => {
  return <p style={{cursor: 'pointer'}} onClick={() => signIn()}>Login</p>
}

export const SignupButton = () => {
  return <Button onClick={() => signIn()}>Signup</Button>
}

export const LogoutButton = () => {
  return <Button onClick={() => signOut()} variant="flat">Sign Out</Button>
}
