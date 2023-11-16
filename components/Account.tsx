"use client"

import React from "react";
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, User} from "@nextui-org/react";
import { getServerSession } from 'next-auth'
import { authOptions } from '../app/api/auth/[...nextauth]/route'
import { useState, useEffect } from "react"

export function Account() {
  
  const [name, setName] = useState(null);
  const [email, setEmail] = useState(null);
  const [image, setImage] = useState(null);

  useEffect(() => {
    const fetchSession = async () => {
      const session = await getServerSession(authOptions);
      setName(session?.user?.name);
      setEmail(session?.user?.email);
      setImage(session?.user?.image);

    };

    fetchSession();
  }, []);


  return (
    <div className="flex items-center gap-4">
      
      
      <Dropdown placement="bottom-end">
        <DropdownTrigger>
        <Avatar
            isBordered
            as="button"
            className="transition-transform"
            src={"https://lh3.googleusercontent.com/a/ACg8ocLDZuskRO9d0F8bVc4RhgBQUK-GD_ePVK1_a6gmUWZ-Og=s96-c"}
          />
        </DropdownTrigger>
        <DropdownMenu aria-label="User Actions" variant="flat">
          <DropdownItem key="profile" className="gap-2 h-14">
            <p className="font-bold">Signed in as</p>
            <p className="font-bold">@ {name} </p>
          </DropdownItem>
          <DropdownItem key="settings">
            My Settings
          </DropdownItem>
          <DropdownItem key="team_settings">Team Settings</DropdownItem>
          <DropdownItem key="analytics">
            Analytics
          </DropdownItem>
          <DropdownItem key="system">System</DropdownItem>
          <DropdownItem key="configurations">Configurations</DropdownItem>
          <DropdownItem key="help_and_feedback">
            Help & Feedback
          </DropdownItem>
          <DropdownItem key="logout" color="danger">
            Log Out
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </div>
  );
}
