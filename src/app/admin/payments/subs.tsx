"use client";

import React from "react";
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@nextui-org/react";

interface Props {
  subscriptions: any[];
}

export default function Subs({ subscriptions }: Props) {
  return (

    <>

{subscriptions && (
        subscriptions.map((produc: any) => (
          <div key={produc.id}>
            {produc.name}
          </div>

))
)}

    <Table aria-label="Example static collection table">
      <TableHeader>
        <TableColumn>NAME</TableColumn>
        <TableColumn>EMAIL</TableColumn>
        <TableColumn>STATUS</TableColumn>
      </TableHeader>
      <TableBody>
        {subscriptions ? (
          subscriptions.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.email}</TableCell> 
              <TableCell>{product.status}</TableCell>
            </TableRow>
          ))
        ) : (
          <TableBody emptyContent={"No rows to display."}>{[]}</TableBody>
        )}

<TableRow key="1">
          <TableCell>Tony Reichert</TableCell>
          <TableCell>CEO</TableCell>
          <TableCell>Active</TableCell>
        </TableRow>
        <TableRow key="2">
          <TableCell>Zoey Lang</TableCell>
          <TableCell>Technical Lead</TableCell>
          <TableCell>Paused</TableCell>
        </TableRow>
      </TableBody>
    </Table>

    </>
  );
}
