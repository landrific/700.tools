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

    
        
        
        {subscriptions ? (
            subscriptions.map((product: any) => (
              <>
              <Table aria-label="Example static collection table">
      <TableHeader>
        <TableColumn>NAME</TableColumn>
        <TableColumn>ROLE</TableColumn>
        <TableColumn>STATUS</TableColumn>
      </TableHeader>
      <TableBody>
              <TableRow key={product.id}>
              <TableCell> {product.name} </TableCell>
              <TableCell> {product.email} </TableCell>
              <TableCell> {product.status} </TableCell>
            </TableRow>
            </TableBody>
    </Table>
    </>

))
) : (
  <Table aria-label="Example empty table">
  <TableHeader>
    <TableColumn>NAME</TableColumn>
    <TableColumn>ROLE</TableColumn>
    <TableColumn>STATUS</TableColumn>
  </TableHeader>
  <TableBody emptyContent={"No rows to display."}>{[]}</TableBody>
</Table>
)}

      
    </>
    
  );
}
