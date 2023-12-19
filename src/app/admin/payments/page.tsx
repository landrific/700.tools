import prisma from "@/src/lib/prisma";

import React from "react";
import {Table, TableHeader, TableColumn, TableBody, TableRow, TableCell} from "@nextui-org/react";

export default async function App() {
  const subs = await prisma.subscription.findMany();

  return (
    <Table aria-label="Example static collection table">
      <TableHeader>
        <TableColumn>NAME</TableColumn>
        <TableColumn>ROLE</TableColumn>
        <TableColumn>STATUS</TableColumn>
      </TableHeader>
      <TableBody>
        
        
        {subs.length > 0 ? (
            subs.map((product) => (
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
  );
}
