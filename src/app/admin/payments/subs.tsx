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

  
  
  

  let totalAmount = 0;
  
  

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
          {subscriptions.map((subscription: any) => {
            let price = '';

            if (subscription.plan === "1 month") {
              price = "4.99";
            } else if (subscription.plan === "1 year") {
              price = "34.99";
            }

            totalAmount += parseFloat(price);

            return (
              <TableRow key={subscription.id}>
                <TableCell>{subscription.orderId}</TableCell>
                <TableCell>{subscription.name}</TableCell>
                <TableCell>{subscription.email}</TableCell>
                <TableCell>{subscription.status}</TableCell>
                <TableCell>{subscription.plan || "N/A"}</TableCell>
                <TableCell>${price}</TableCell>
                <TableCell>{subscription.renewsAt}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={3}>Total</TableCell>
            <TableCell className="text-right">${totalAmount.toFixed(2)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>

    </>
  );
}
