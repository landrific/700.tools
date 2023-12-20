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

  
  
  let price = '';

  if (subscriptions.plan === "1 month") {
price = "499";
  } else if (subscriptions.plan === "1 year") {
    price = "3499";
  }else if (subscriptions.plan === "One Time") {
    price = "3999";
  } 

  return (

    <>

<Table>
      <TableCaption>A list of your recent subscriptions.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Plan</TableHead>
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
            <TableCell > ${subscription.price / 100} </TableCell>
            <TableCell>{subscription.renewsAt}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total</TableCell>
          <TableCell className="text-right">${price}</TableCell>
        </TableRow>
      </TableFooter>
    </Table>

    </>
  );
}
