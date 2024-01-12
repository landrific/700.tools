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
  subscriptions: any[];
}

export default function Subs({ subscriptions }: Props) {
  const formattedRenewsAt = (renewsAt: string) => {
    return new Date(renewsAt).toLocaleString("en-US", {
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      timeZoneName: "short",
    });
  };

  const totalAmount = subscriptions.reduce((total, subscription) => total + subscription.price / 100, 0);

  
  return (
    <>
      <Table>
        <TableCaption>A list of your recent subscriptions.</TableCaption>
        <TableHeader>
          <TableRow>
          <TableHead>orderId</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Plan</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead className="text-right">Expire</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {subscriptions.map((subscription) => (
            <TableRow key={subscription.id}>
              <TableCell>{subscription.orderId}</TableCell>
              <TableCell>{subscription.name}</TableCell>
              <TableCell>{subscription.email}</TableCell>
              <TableCell>{subscription.status}</TableCell>
              <TableCell>{subscription.plan || "N/A"}</TableCell>
              <TableCell className="text-right">${subscription.price / 100}</TableCell>
              <TableCell className="text-right">
                {formattedRenewsAt(subscription.renewsAt)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
        <TableRow>
          <TableCell colSpan={5}>Total</TableCell>
          <TableCell className="text-right">${totalAmount.toFixed(2)}</TableCell>
        </TableRow>
      </TableFooter>
      </Table>
    </>
  );
}
