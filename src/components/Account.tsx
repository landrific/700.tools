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
  BarChart3,
  Wrench,
  CircleDollarSign,
  GanttChartSquare,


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
 
  return (
    <>
    <DropdownMenu>
      <DropdownMenuTrigger style={{cursor:'pointer'}} asChild>
     
        <Avatar
          isBordered
          radius="full"
          src={user?.image || ''}
          
        />

      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>Hey, {user?.name} 👋 </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
        <Link href={"/mytools"}>
          <DropdownMenuItem>
            <Wrench  className="w-4 h-4 mr-2" />
            <span>My Tools</span>
            
          </DropdownMenuItem>
          </Link>

          <Link href={"/analytics"}>
          <DropdownMenuItem>
            <BarChart3 className="w-4 h-4 mr-2" />
            <span>Analytics</span>
            
          </DropdownMenuItem>
          </Link>

          <Link href={"/settings"}>
          <DropdownMenuItem disabled>
            <Settings className="w-4 h-4 mr-2" />
            <span>Settings</span>
            
          </DropdownMenuItem>
          </Link>
          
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
        
        <Link href={"/pricing"}>
        <DropdownMenuItem>
        <CircleDollarSign className="w-4 h-4 mr-2" />
          <span>Pricing</span>
        </DropdownMenuItem>
        </Link>

        <Link href={"/features"}>
        <DropdownMenuItem>
        <GanttChartSquare className="w-4 h-4 mr-2" />
          <span>Features</span>
        </DropdownMenuItem>
        </Link>

        <Link href={"/contact"}>
        <DropdownMenuItem>
          <LifeBuoy className="w-4 h-4 mr-2" />
          <span>Support</span>
        </DropdownMenuItem>
        </Link>
        
        <DropdownMenuSeparator />
     
         <LogoutButton /> 
          
       
      </DropdownMenuContent>
    </DropdownMenu>
    </>
  )
}
