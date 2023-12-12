import {
  Cloud,
  CreditCard,
  Github,
  Keyboard,
  LifeBuoy,
  LogOut,
  Mail,
  MessagesSquare,
  Plus,
  PlusCircle,
  Settings,
  User,
  UserPlus,
  Users,
  Star,
  Megaphone,
  BadgeCheck,
  Trophy,


} from "lucide-react"

import Link from "next/link"

import { PhoneIcon, AddIcon, WarningIcon, ChatIcon } from '@chakra-ui/icons'

import { Button } from "@/src/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu"

import {
  
  AvatarFallback,
  AvatarImage,
} from "@/src/components/ui/avatar"
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";
import {Badge, Avatar} from "@nextui-org/react";
import { LogoutButton } from "@/src/app/auth"

export async function Menu() {
  const session = await getServerSession(authOptions);

  const user = session?.user;
 
  
    const fetchSubscriptionStatus = async () => {
      const session = await getServerSession(authOptions);
      const user = session?.user || {};
      const userEmail = user.email || '';

      // Save email to localStorage
      localStorage.setItem('userEmail', userEmail);

      
    };
fetchSubscriptionStatus();
 
  return (
    <>
    <DropdownMenu>
      <DropdownMenuTrigger style={{cursor:'pointer'}} asChild>
      {user?.image && 
        <Avatar
          isBordered
          radius="full"
          src={user?.image}
        />
}
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>My Account </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem>
            <User className="w-4 h-4 mr-2" />
            <span>Profile</span>
            
          </DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCard className="w-4 h-4 mr-2" />
            <span>Billing</span>
            
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className="w-4 h-4 mr-2" />
            <span>Settings</span>
            
          </DropdownMenuItem>
          
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          
         
          
          <DropdownMenuItem disabled>
            <Star  className="w-4 h-4 mr-2" />
          <span>Reviews</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem disabled>
        <BadgeCheck className="w-4 h-4 mr-2" />
          <span>Verified Badge</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem disabled>
        <Trophy className="w-4 h-4 mr-2" />
          <span>Product of the Week</span>
        </DropdownMenuItem>

          <DropdownMenuItem disabled>
          <MessagesSquare className="w-4 h-4 mr-2" />
          <span>ChatFolks</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem disabled>
        <Megaphone  className="w-4 h-4 mr-2" />
          <span>Promoted</span>
        </DropdownMenuItem>

        
        </DropdownMenuGroup>

        <DropdownMenuSeparator />
        
        <DropdownMenuItem>
          <LifeBuoy className="w-4 h-4 mr-2" />
          <span>Support</span>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <LogOut className="w-4 h-4 mr-2" />
          <span><LogoutButton /> </span>
          
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    </>
  )
}
