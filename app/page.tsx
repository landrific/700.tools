"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import prisma from "@/lib/prisma";
import './index.css';

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import ToolCard from '@/components/tools';
import { RocketIcon } from "@radix-ui/react-icons";
import "./style.css";
import './ProductCard.css';

import Newslett from "./subscribe";
import { PlusCircle } from "lucide-react";
import { Button } from "@nextui-org/react";

const Home = async () => {
  const tools = await prisma.tools.findMany({
    where: {
      isAccepted: true,
      paidTo: {
        gt: new Date(),
      }
    }
  });

  const Ptools = await prisma.tools.findMany({
    where: {
      isAccepted: true,
      isPromoted: true,
      paidTo: {
        gt: new Date(),
      },
      endsPromoted: {
        gt: new Date(),
      }
    }
  });

  const spots_left = 700 - tools.length;

  // Function to check if a product is new
  const isNewProduct = (createdAt: Date): boolean => {
    const currentDate = new Date();
    const differenceInMilliseconds = currentDate.getTime() - createdAt.getTime();
    const differenceInHours = differenceInMilliseconds / (1000 * 60 * 60); // Convert milliseconds to hours
    return differenceInHours < 24;
  };

  // Shuffle and sort logic
  const shuffledtools = [...tools].sort(() => Math.random() - 0.5);
  const shuffledtoolsP = [...tools].sort(() => Math.random() - 1);

  const sortedtoolsP = shuffledtoolsP.sort((a, b) => {
    if (a.isPromoted && !b.isPromoted) {
      return -1;
    } else if (!a.isPromoted && b.isPromoted) {
      return 1;
    } else if (a.isPromoted && b.isPromoted) {
      return 0;
    } else {
      return Math.random() - 0.5;
    }
  });

  const sortedtools = shuffledtools.sort((a, b) => {
    if (a.isVerified && !a.isPromoted && !b.isPromoted) {
      return -1;
    } else if (b.isVerified && !b.isPromoted && !a.isPromoted) {
      return 1;
    } else if (isNewProduct(a.createdAt) && !isNewProduct(b.createdAt)) {
      return -1;
    } else if (!isNewProduct(a.createdAt) && isNewProduct(b.createdAt) && a.isVerified && b.isVerified && !a.isPromoted && !b.isPromoted) {
      return 1;
    } else {
      return Math.random() - 0.5;
    }
  });

  const limitedtoolsP = sortedtoolsP;
  const filteredPromotedtools = Ptools;

  const newtools = limitedtoolsP.filter((tool) => {
    const currentDate = new Date();
    const twentyFourHoursAgo = new Date(currentDate);
    twentyFourHoursAgo.setHours(currentDate.getHours() - 24);
    return new Date(tool.createdAt) > twentyFourHoursAgo;
  });

  const filteredtools = sortedtools.filter((tool) => !newtools.includes(tool));

  // State for the number of items to display
  const [visibleTools, setVisibleTools] = useState(15);
  const [loadingMore, setLoadingMore] = useState(false);

  // Scroll event to load more tools
  const handleScroll = () => {
    if (window.innerHeight + document.documentElement.scrollTop !== document.documentElement.offsetHeight || loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleTools(prevVisibleTools => prevVisibleTools + 10);
      setLoadingMore(false);
    }, 1000); // Delay for loading more items, you can adjust this
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Combine all tools into one array for rendering
  const combinedTools = [...filteredPromotedtools, ...newtools, ...filteredtools];

  return (
    <>
      <div className={"alertGrid"}>
        <Alert>
          <RocketIcon className="w-4 h-4" />
          <AlertTitle>Heads up!</AlertTitle>
          <AlertDescription>
            {spots_left > 0 ? (
              <>
                <span className="green-dot"></span>
              </>
            ) : (
              <>
                <span className="red-dot"></span>
              </>
            )}
            <span className="styled-text">
              {spots_left > 0
                ? "Only " + spots_left + " Spots Remaining"
                : "0 Spots Remaining"}
            </span>
            <br />
            Your Access to the Ultimate List of 700 tools. <br />
            Hand-Selected and Human-Maintained. <p />
          </AlertDescription>
        </Alert>

        <Alert>
          <Link key="create" href={"/add"}>
            <Button
              radius="full"
              style={{
                width: "100%",
                marginBottom: "3px",
                backgroundColor: "#00FFFF",
                color: "black",
              }}
            >
              <PlusCircle /> Add tool
            </Button>
          </Link>

          <Newslett />
        </Alert>
      </div>

      <div className={"cardGrid"}>
        {combinedTools.slice(0, visibleTools).map((tool: any) => (
          <ToolCard
            key={tool.id}
            toolName={tool.toolName}
            toolUrl={tool.toolUrl}
            website={tool.website}
            slogan={tool.slogan}
            logos={tool.logos || tool.imageURL}
            isClicked={false}
            twitter={tool.twitter}
            isPromoted={tool.isPromoted}
            isVerified={tool.isVerified}
            isNew={isNewProduct(new Date(tool.createdAt))}
          />
        ))}
      </div>

      {loadingMore && <div className="loading">Loading more tools...</div>}
    </>
  );
};

export default Home;
