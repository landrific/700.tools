"use client"
import React from "react"
import { Icons } from "./icons"
import { Button } from "./ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card"

import { Label } from "./ui/label"

import {Input} from "@nextui-org/react";
import {EyeFilledIcon} from "./EyeFilledIcon";
import {EyeSlashFilledIcon} from "./EyeSlashFilledIcon";


export function DemoCreateAccount() {
    const [isVisible, setIsVisible] = React.useState(false);

    const toggleVisibility = () => setIsVisible(!isVisible);

  return (
    <Card>
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Create an account</CardTitle>
        <CardDescription>
          Enter your email below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid grid-cols-2 gap-6">
          <Button variant="outline">
            <Icons.gitHub className="w-4 h-4 mr-2" />
            Github
          </Button>
          <Button variant="outline">
            <Icons.google className="w-4 h-4 mr-2" />
            Google
          </Button>
        </div>
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="px-2 bg-background text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>
        <div className="grid gap-2">
          
          <Input
      isClearable
      type="email"
      label="Email"
      variant="bordered"
      placeholder="Enter your email"
      defaultValue=""
      isRequired
      onClear={() => console.log("input cleared")}
      
    />
        </div>
        <div className="grid gap-2">
        <Input
      label="Password"
      variant="bordered"
      placeholder="Enter your password"
      isRequired
      endContent={
        <button className="focus:outline-none" type="button" onClick={toggleVisibility}>
          {isVisible ? (
            <EyeSlashFilledIcon className="text-2xl pointer-events-none text-default-400" />

          ) : (
            <EyeFilledIcon className="text-2xl pointer-events-none text-default-400 " />



          )}
        </button>
      }
      type={isVisible ? "text" : "password"}
      
    />
        </div>
      </CardContent>
      <CardFooter>
        <Button type="submit" className="w-full">Create account</Button>
      </CardFooter>
    </Card>
  )
}