"use client";

import React from "react";
import { UserRole as UserRoleEnum } from '@prisma/client';

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/src/components/ui/table";


import axios from "axios";
import toast from "react-hot-toast";

import { useRouter } from "next/navigation";

interface Props {
  users: any[];
}

export default function Subs({ users }: Props) {
  const router = useRouter();

  const formattedRenewsAt = (renewsAt: string) => {
    return new Date(renewsAt).toLocaleString("en-US", {
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      timeZoneName: "short",
    });
  };

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>, email: string) => {
    const role = e.target.value as UserRoleEnum;

    const task = {
      email,
      role,
    };

    try {
      const res = await axios.put(`/api/admin/users`, task);

      if (res.data.error) {
        toast.error(res.data.error);
      } else {
        toast.success("Role Updated.");
      }
    } catch (error) {
      toast.error("Uh, Error Please Try Again.");
      console.error(error);
    }
    router.refresh();
  };

  return (
    <>
      <Table>
        <TableCaption>A list of your recent users.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>ToolName</TableHead>
            <TableHead className="text-right">CreatedAt</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>
              <TableCell>
                <select
                  onChange={(e) => handleChange(e, user.email)}
                  value={user.role}
                  style={{ backgroundColor: 'transparent', color: 'white' }}
                >
                  <option style={{ color: 'white' }} value={UserRoleEnum.ADMIN}>Admin</option>
                  <option style={{ color: 'white' }} value={UserRoleEnum.USER}>User</option>
                </select>
              </TableCell>
              <TableCell>{user.toolName || "N/A"}</TableCell>
              <TableCell className="text-right">
                {formattedRenewsAt(user.createdAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={5}>Total</TableCell>
            <TableCell className="text-right">{users.length}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </>
  );
}
