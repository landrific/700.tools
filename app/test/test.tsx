"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import Link from "next/link";

import React from "react";

import Image from "next/image";
import { Chip } from "@nextui-org/chip";

import "../style.css";
import "../ProductCard.css";
import { Input } from "@nextui-org/react";
import { SearchIcon } from "../SearchIcon";
import { useGlobalState } from "@/app/create/context/globalProvider";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Avatar,
  Button,
} from "@nextui-org/react";
import ToolCard from "@/components/tools";
import Newslett from "../subscribe";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface Props {
  tools: any[];
}

const ToolTEST2 = ({ tools }: Props) => {
  const [clickedItemId, setClickedItemId] = useState<number | null>(null);
  const [clicked, setClicked] = useState(false);

  const filteredtools = tools;

  const isNewProduct = (createdAt: Date): boolean => {
    const currentDate = new Date();
    const differenceInMilliseconds =
      currentDate.getTime() - createdAt.getTime();
    const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);
    return differenceInDays < 2;
  };

  const handleClick = (id: any) => {
    setClicked(true);
    setClickedItemId(id);
  };

  return (
    <>
      <div className={"cardGrid"}>
        {tools.length > 0 ? (
          tools.map((tool: any) => (
            <div key={tool.id} onClick={() => handleClick(tool.id)}>
              <ToolCard
                key={tool.id}
                toolName={tool.toolName}
                toolUrl={tool.toolUrl}
                website={tool.website}
                slogan={tool.slogan}
                logos={tool.logos}
                isClicked={clicked && clickedItemId === tool.id}
                twitter={tool.twitter}
                isPromoted={false}
                isNew={isNewProduct(new Date(tool.createdAt))}
              />
            </div>
          ))
        ) : (
          <div className="no-items-found">
            <img src="/nop.png" alt="no-product" height={320} width={320} />
          </div>
        )}
      </div>
    </>
  );
};

export default ToolTEST2;
