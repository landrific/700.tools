"use client";

import React from "react";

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

interface Props {
  subscriptions: any;
}

export default function Subs({ subscriptions }: Props) {

  
  

  return (

    <>

<Table>
      <TableCaption>A list of your recent subscriptions.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Plan</TableHead>
          <TableHead>Amount</TableHead>
          <TableHead className="text-right">Expire On</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {subscriptions.map((subscription: any) => (
          <TableRow key={subscription.id}>
            <TableCell>{subscription.name}</TableCell>
            <TableCell>{subscription.email}</TableCell>
            <TableCell>{subscription.status}</TableCell>
            <TableCell>{subscription.plan || "N/A"}</TableCell>
            <TableCell >${subscription.price / 100}</TableCell>
            <TableCell className="text-right">{subscription.renewsAt || "N/A"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    
    </Table>

    </>
  );
}
