"use client";

import React, { useState } from "react";
import { PlusCircle, XCircle } from "lucide-react";
import { Button, Input } from "@nextui-org/react";

interface Plan {
  name: string;
  price: string;
}

interface Props {
  user: any;
  tool: any;
}

export const Submit = ({ tool, user }: Props) => {
  const [plans, setPlans] = useState<Plan[]>(JSON.parse(tool.plans));

  return (
    <>
      {plans.map((plan, index) => (
        <div key={index}>
          <div>
            <strong>Name:</strong> {plan.name}
          </div>
          <div>
            <strong>Price:</strong> {plan.price}
          </div>
        </div>
      ))}
    </>
  );
};
