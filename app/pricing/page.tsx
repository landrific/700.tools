"use client";

import React from "react";
import {Table, TableHeader, TableColumn, TableBody, TableRow, TableCell, getKeyValue} from "@nextui-org/react";
import styled from "styled-components";
import '../index.css';

// Styled Component
const PricingContainer = styled.div`
  background-color: #f7f7f7;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

const Plan = styled.div`
  margin-bottom: 20px;
`;

const PlanTitle = styled.h2`
  color: #333;
`;

const PlanDetails = styled.p`
  color: #666;
`;

const PlanPrice = styled.p`
  color: #ff6600;
  font-size: 1.2em;
`;

const discountLineStyle = {
    textDecoration: 'line-through',
    color: 'gray',
    marginTop: '5px',
  };

const rows = [
    {
      key: "1",
      plan_name: "Monthly",
      PRICE: "4.99$",
      OFFER: "1$ FIRST MONTH",
    },
    {
        key: "2",
        plan_name: "Annual",
        PRICE: "34.99$",
        OFFER: "-40%",
      },

      {
        key: "3",
        plan_name: "One Time Payment",
        PRICE: "39.99$",
        OFFER: <p style={discountLineStyle}>69.99$</p>,
      },
   
  ];

const columns = [
    {
      key: "plan_name",
      label: "PLAN NAME",
    },
    {
      key: "PRICE",
      label: "PRICE",
    },
    {
      key: "OFFER",
      label: "OFFER",
    },
  ];
export default function App() {
  return (
    <>
    <div className="product">
    <Table style={{width:'100%'}} aria-label="Example table with dynamic content">
      <TableHeader columns={columns}>
        {(column) => <TableColumn key={column.key}>{column.label}</TableColumn>}
      </TableHeader>
      <TableBody items={rows}>
        {(item) => (
          <TableRow key={item.key}>
            {(columnKey) => <TableCell>{getKeyValue(item, columnKey)}</TableCell>}
          </TableRow>
        )}
      </TableBody>
    </Table>

<br />
   </div>

    </>
  );
}
