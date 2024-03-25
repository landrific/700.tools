"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import Link from "next/link";

import React from "react";

import Image from "next/image";
import { Chip } from "@nextui-org/chip";

import "./style.css";
import "./ProductCard.css";
import { Input } from "@nextui-org/react";
import { SearchIcon } from "./SearchIcon";
import { useGlobalState } from "@/app/create/context/globalProvider";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Avatar,
  Button,
} from "@nextui-org/react";

interface Props {
  tools: any;
}

const ToolsPage = ({ tools }: Props) => {
  const [isFollowed, setIsFollowed] = React.useState(false);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [visibleItems, setVisibleItems] = useState<number>(20);

  const handleSearchInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSearchQuery(event.target.value);
  };

  // Function to check if a product is new
  const isNewProduct = (createdAt: Date): boolean => {
    const currentDate = new Date();
    const differenceInMilliseconds =
      currentDate.getTime() - createdAt.getTime();
    const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);
    return differenceInDays < 2;
  };

  // Shuffle all tools randomly
  const shuffledtools = [...tools].sort(() => Math.random() - 0.5);

  const shuffledtoolsP = [...tools].sort(() => Math.random() - 1);

  const sortedtoolsP = shuffledtoolsP.sort((a, b) => {
    if (a.isPromoted && !b.isPromoted) {
      return -1; // Promoted items come first
    } else if (!a.isPromoted && b.isPromoted) {
      return 1; // Promoted items come first
    } else if (a.isPromoted && b.isPromoted) {
      return 0; // Both items are promoted, no change in order
    } else {
      // Randomize the order for other cases
      return Math.random() - 0.5;
    }
  });

  const sortedtools = shuffledtools.sort((a, b) => {
    if (a.isVerified && !a.isPromoted && !b.isPromoted) {
      return -1; // Verified and non-promoted items come first
    } else if (b.isVerified && !b.isPromoted && !a.isPromoted) {
      return 1; // Verified items come next
    } else if (isNewProduct(a.createdAt) && !isNewProduct(b.createdAt)) {
      return -1; // New items come next
    } else if (
      !isNewProduct(a.createdAt) &&
      isNewProduct(b.createdAt) &&
      a.isVerified &&
      b.isVerified &&
      !a.isPromoted &&
      !b.isPromoted
    ) {
      return 1; // Non-new items come after new items
    } else {
      // Randomize the order for other cases
      return Math.random() - 0.5;
    }
  });

  useEffect(() => {
    // Add a scroll event listener
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight;
      const totalHeight = document.documentElement.scrollHeight;

      // Load more items when the user is close to the bottom (adjust the threshold as needed)
      if (scrollPosition >= totalHeight - 800 && visibleItems < tools.length) {
        setVisibleItems((prevVisibleItems) => prevVisibleItems + 100); // Adjust as needed
      }
    };

    // Attach the event listener
    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [visibleItems, tools.length]);

  const { updateTool } = useGlobalState();

  const handleClicks = async (toolUrl: any) => {
    const Tool = {
      toolUrl,
    };

    try {
      const res = await axios.put(`/api/tools`, Tool);
    } catch (error) {}
  };

  const XTWT = (
    <svg
      className="fill-current"
      height="20"
      viewBox="0 0 1200 1227"
      width="24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"></path>
    </svg>
  );

  // Function to load more products
  const loadMore = () => {
    // Increment the visibleItems state by the desired number
    setVisibleItems((prevVisibleItems) => prevVisibleItems + 100); // Adjust as needed
  };

  const limitedtools = sortedtools.slice(0, visibleItems);

  const limitedtoolsP = sortedtoolsP.slice(0, visibleItems);
  
  const filteredPromotedTools = limitedtoolsP.filter(
    (tool) => tool.isPromoted && tool.endsPromoted > new Date()
  );

  const filteredtools = limitedtools.filter(
    (post) =>
      post.toolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.slogan?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const limitToolName = (toolName: string): string => {
    const words = toolName.split(" ");
    if (words.length > 3) {
      return words.slice(0, 3).join(" ") + "...";
    }
    return toolName;
  };

  return (
    <>
      <div className="w-full">
        <div className="card-container" style={{ marginTop: "10px" }}>
          <div className="flex justify-center search">
            <Input
              type="text"
              value={searchQuery}
              onChange={handleSearchInputChange}
              label="Search"
              radius="lg"
              style={{ maxWidth: "67rem" }}
              classNames={{
                label: "text-black/50 dark:text-white/90",
                input: [
                  "bg-transparent",
                  "text-black/90 dark:text-white/90",
                  "placeholder:text-default-700/50 dark:placeholder:text-white/60",
                ],
                innerWrapper: "bg-transparent",
                inputWrapper: [
                  "shadow-xl",
                  "bg-default-200/50",
                  "dark:bg-default/60",
                  "backdrop-blur-xl",
                  "backdrop-saturate-200",
                  "hover:bg-default-200/70",
                  "dark:hover:bg-default/70",
                  "group-data-[focused=true]:bg-default-200/50",
                  "dark:group-data-[focused=true]:bg-default/60",
                  "!cursor-text",
                ],
              }}
              placeholder="Type to search..."
              startContent={
                <SearchIcon className="text-black/50 mb-0.5 dark:text-white/90 text-slate-400 pointer-events-none flex-shrink-0" />
              }
            />
          </div>

          {limitedtools.length > 0 ? (
            <div className="card-container" style={{ marginTop: "10px" }}>
              {filteredPromotedTools.length > 0 &&
                filteredPromotedTools.map((product: any) => (
                  <div className="product-card-wrapper" key={product.id}>
                    <Link
                      target="_blank"
                      className="card"
                      onClick={() => handleClicks(product.toolUrl)}
                      href={`https://${product.website}/?ref=700.tools`}
                    >
                      <Card className="card">
                        <CardHeader className="justify-between">
                          <div className="flex gap-5">
                            <Avatar
                              isBordered
                              radius="full"
                              size="md"
                              src={product.logos}
                            />
                            <div className="flex flex-col items-start justify-center gap-1">
                              <h4 className="font-semibold leading-none text-small text-default-600">
                                {product.toolName}{" "}
                                {product.isPromoted || product.isVerified ? (
                                  <Image
                                    src={"/verified.png"}
                                    style={{
                                      minHeight: "5px",
                                      margin: "2px",
                                      display: "inline",
                                    }}
                                    alt=""
                                    width={20}
                                    height={20}
                                  />
                                ) : (
                                  ""
                                )}
                              </h4>
                              <h5 className="tracking-tight text-small text-default-400">
                                {product.twitter && "@" + product.twitter}
                              </h5>
                            </div>
                          </div>

                          {product.isPromoted ? (
                            <Chip size="sm">Ad</Chip>
                          ) : null}
                        </CardHeader>
                        <CardBody className="px-3 py-0 text-small text-default-400">
                          <p>{product.slogan}</p>
                        </CardBody>
                        <CardFooter className="gap-3">
                          <div className="flex gap-1">
                            <p className="font-semibold text-default-400 text-small">
                              4
                            </p>
                            <p className=" text-default-400 text-small">
                              Following
                            </p>
                          </div>
                          <div className="flex gap-1">
                            <p className="font-semibold text-default-400 text-small">
                              97.1K
                            </p>
                            <p className="text-default-400 text-small">
                              Followers
                            </p>
                          </div>
                        </CardFooter>
                      </Card>
                    </Link>
                  </div>
                ))}

              {filteredtools.length > 0 ? (
                filteredtools.slice(0, visibleItems).map((product: any) => (
                  <div className="product-card-wrapper" key={product.id}>
                    <Link
                      className="card"
                      onClick={() => handleClicks(product.toolUrl)}
                      href={`/${product.toolUrl}`}
                    >
                      <Card className="card">
                        <CardHeader className="justify-between">
                          <div className="flex gap-5">
                            <Avatar
                              isBordered
                              radius="full"
                              size="md"
                              src={product.logos}
                            />
                            <div className="flex flex-col items-start justify-center gap-1">
                              <h4 className="font-semibold leading-none text-small text-default-600">
                                {product.toolName}{" "}
                                {product.isPromoted || product.isVerified ? (
                                  <Image
                                    src={"/verified.png"}
                                    style={{
                                      minHeight: "5px",
                                      margin: "2px",
                                      display: "inline",
                                    }}
                                    alt=""
                                    width={20}
                                    height={20}
                                  />
                                ) : (
                                  ""
                                )}
                              </h4>
                              <h5 className="tracking-tight text-small text-default-400">
                                {product.twitter && "@" + product.twitter}
                              </h5>
                            </div>
                          </div>

                          {isNewProduct(product.createdAt) ? (
                            <Chip
                              size="sm"
                              variant="shadow"
                              classNames={{
                                base: "bg-gradient-to-br from-indigo-500 to-pink-500 border-small border-white/50 shadow-pink-500/30",
                                content: "drop-shadow shadow-black text-white",
                              }}
                            >
                              New
                            </Chip>
                          ) : null}
                        </CardHeader>
                        <CardBody className="px-3 py-0 text-small text-default-400">
                          <p>{product.slogan}</p>
                        </CardBody>
                        <CardFooter className="gap-3">
                          <div className="flex gap-1">
                            <p className="font-semibold text-default-400 text-small">
                              4
                            </p>
                            <p className=" text-default-400 text-small">
                              Following
                            </p>
                          </div>
                          <div className="flex gap-1">
                            <p className="font-semibold text-default-400 text-small">
                              97.1K
                            </p>
                            <p className="text-default-400 text-small">
                              Followers
                            </p>
                          </div>
                        </CardFooter>
                      </Card>
                    </Link>
                  </div>
                ))
              ) : (
                <div className="no-items-found">
                  <Image
                    src="/nop.png"
                    alt="no-product"
                    height={320}
                    width={320}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="no-items-found" style={{ marginTop: "15px" }}>
              <Image
                src="/welcome.png"
                loading="eager"
                priority
                alt="no-product"
                height={320}
                width={320}
              />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ToolsPage;
