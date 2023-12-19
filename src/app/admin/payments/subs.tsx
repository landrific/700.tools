"use client";

import React from "react";
import {Table, TableHeader, TableColumn, TableBody, TableRow, TableCell} from "@nextui-org/react";

interface Props {

  subscriptions: any;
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
        <TableColumn>ROLE</TableColumn>
        <TableColumn>STATUS</TableColumn>
      </TableHeader>
      <TableBody>
        
        
        {subscriptions ? (
            subscriptions.map((product: any) => (
              <TableRow key={product.id}>
              <TableCell> {product.name} </TableCell>
              <TableCell> {product.email} </TableCell>
              <TableCell> {product.status} </TableCell>
            </TableRow>

))
) : (
  <TableBody emptyContent={"No rows to display."}>{[]}</TableBody>
)}

      </TableBody>
    </Table>
    </>
    
  );
}
