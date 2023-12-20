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
        <TableHead>OrderID</TableHead>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Plan</TableHead>
          <TableHead>RenewsAt</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {subscriptions.map((subscription: any) => (
          
          <TableRow key={subscription.id}>
            <TableCell>{subscription.orderId}</TableCell>
            <TableCell>{subscription.name}</TableCell>
            <TableCell>{subscription.email}</TableCell>
            <TableCell>{subscription.status}</TableCell>
            <TableCell>{subscription.plan || "N/A"}</TableCell>
            <TableCell>${subscription.price / 100}</TableCell>
            <TableCell>{subscription.renewsAt}</TableCell>
            
          </TableRow>
        ))}
      </TableBody>
      
    </Table>

    </>
  );
}
