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

interface Subscription {
  id: number;
  orderId: number;
  name: string;
  email: string;
  status: string;
  plan: string;
  price: number;
  renewsAt: string;
}

interface Props {
  subscriptions: Subscription[];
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
            <TableHead className="text-right">Amount</TableHead>
            <TableHead>RenewsAt</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {subscriptions.map((subscription) => {
            let price = 0;

            if (subscription.plan === "1 month") {
              price = 499;
            } else if (subscription.plan === "1 year") {
              price = 3499;
            } else if (subscription.plan === "One Time") {
              price = 3999;
            }

            return (
              <TableRow key={subscription.id}>
                <TableCell>{subscription.orderId}</TableCell>
                <TableCell>{subscription.name}</TableCell>
                <TableCell>{subscription.email}</TableCell>
                <TableCell>{subscription.status}</TableCell>
                <TableCell>{subscription.plan || "N/A"}</TableCell>
                <TableCell className="text-right">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                  }).format(price / 100)}
                </TableCell>
                <TableCell>{subscription.renewsAt}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
}
