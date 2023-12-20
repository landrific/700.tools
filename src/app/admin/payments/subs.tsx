"use client";

import React from "react";

import {Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, getKeyValue} from "@nextui-org/react";

interface Props {
  subscriptions: any[];
}

export default function Subs({ subscriptions }: Props) {
  return (

    <>


<Table aria-label="Example static collection table">
      <TableHeader>
        <TableColumn>ID</TableColumn>
        <TableColumn>ORDER ID</TableColumn>
        <TableColumn>NAME</TableColumn>
        <TableColumn>EMAIL</TableColumn>
        <TableColumn>STATUS</TableColumn>
        <TableColumn>RENEWS AT</TableColumn>
        <TableColumn>PLAN</TableColumn>
        <TableColumn>CREATED AT</TableColumn>
        <TableColumn>UPDATED AT</TableColumn>
      </TableHeader>
      <TableBody>
        {subscriptions.map(subscription => (
          <TableRow key={subscription.id}>
            <TableCell>{subscription.id}</TableCell>
            <TableCell>{subscription.orderId}</TableCell>
            <TableCell>{subscription.name || "N/A"}</TableCell>
            <TableCell>{subscription.email}</TableCell>
            <TableCell>{subscription.status}</TableCell>
            <TableCell>{subscription.renewsAt.toString()}</TableCell>
            <TableCell>{subscription.plan || "N/A"}</TableCell>
            <TableCell>{subscription.createdAt.toString()}</TableCell>
            <TableCell>{subscription.updatedAt.toString()}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>

    </>
  );
}
