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

interface Props {
  posts: any;
}

const BlogsPage = ({ posts }: Props) => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [visibleItems, setVisibleItems] = useState<number>(50);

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

  const endADS = (endsPromoted: Date): boolean => {
    const currentDate = new Date();
    const differenceInMilliseconds =
      currentDate.getTime() - endsPromoted.getTime();
    const differenceInDays = differenceInMilliseconds / (1000 * 60 * 60 * 24);
    return differenceInDays < 2;
  };

  // Shuffle all posts randomly
  const shuffledPosts = [...posts].sort(() => Math.random() - 0.5);

  const shuffledPostsP = [...posts].sort(() => Math.random() - 1);

  const sortedPostsP = shuffledPostsP.sort((a, b) => {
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

  const sortedPosts = shuffledPosts.sort((a, b) => {
    if (isNewProduct(a.createdAt) && !isNewProduct(b.createdAt)) {
      return -1; // New items come first
    } else if (isNewProduct(b.createdAt) && !isNewProduct(a.createdAt)) {
      return 1; // New items come next
    } else if (a.isVerified && !a.isPromoted && !b.isPromoted) {
      return -1; // Verified and non-promoted items come after new items
    } else if (b.isVerified && !b.isPromoted && !a.isPromoted) {
      return 1; // Verified items come next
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
      if (scrollPosition >= totalHeight - 800 && visibleItems < posts.length) {
        setVisibleItems((prevVisibleItems) => prevVisibleItems + 100); // Adjust as needed
      }
    };

    // Attach the event listener
    window.addEventListener("scroll", handleScroll);

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [visibleItems, posts.length]);

  const { updatetool } = useGlobalState();

  const handleClicks = async (toolUrl: any) => {
    const tool = {
      toolUrl,
    };

    try {
      const res = await axios.put(`/api/tools`, tool);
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

  const limitedPosts = sortedPosts.slice(0, visibleItems);

  const limitedPostsP = sortedPostsP.slice(0, visibleItems);
  const filteredPromotedtools = limitedPostsP.filter((tool) => tool.isPromoted);

  const filteredPosts = limitedPosts.filter(
    (post) =>
      post.toolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.slogan?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const limittoolName = (toolName: string): string => {
    const words = toolName.split(" ");
    if (words.length > 3) {
      return words.slice(0, 3).join(" ") + "...";
    }
    return toolName;
  };

  return (
    <>
      <div className="w-full">
        <Input
          type="text"
          value={searchQuery}
          onChange={handleSearchInputChange}
          label="Search"
          radius="lg"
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

        {limitedPosts.length > 0 ? (
          <div className="card-container" style={{ marginTop: "10px" }}>
            {filteredPromotedtools.length > 0 &&
              filteredPromotedtools.map((product: any) => (
                <Link
                  target="_blank"
                  onClick={() => handleClicks(product.toolUrl)}
                  className="product-card-wrapper card"
                  key={product.id}
                  href={`https://${product.website}?ref=700.tools`}
                >
                  <div className="promoted-badge">
                    {product.isPromoted ? <Chip size="sm">Ad</Chip> : null}

                    <div></div>
                  </div>

                  <div className="products">
                    <Image
                      src={product.imageURL}
                      alt={product.toolName}
                      height={80}
                      width={80}
                      priority
                      style={{ maxHeight: "80px", maxWidth: "80px" }}
                    />
                    <div className="card-content">
                      <h2 className="product-title">
                        {limittoolName(product.toolName)}
                        {product.isPromoted || product.isVerified ? (
                          <Image
                            src={"/verified.png"}
                            style={{
                              minHeight: "5px",
                              margin: "3px",
                              display: "inline",
                            }}
                            alt=""
                            width={20}
                            height={20}
                          />
                        ) : (
                          ""
                        )}
                      </h2>

                      <p className="product-slogan">{product.slogan}</p>
                    </div>
                  </div>
                </Link>
              ))}

            {filteredPosts.length > 0 ? (
              filteredPosts.slice(0, visibleItems).map((product: any) => (
                <Link
                  className="product-card-wrapper card"
                  key={product.id}
                  href={`/${product.toolUrl}`}
                >
                  <div className="promoted-badge">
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

                    <div></div>
                  </div>

                  <div className="products">
                    <Image
                      src={product.imageURL}
                      alt={product.toolName}
                      height={80}
                      width={80}
                      priority
                      style={{ maxHeight: "80px", maxWidth: "80px" }}
                    />
                    <div className="card-content">
                      <h2 className="product-title">
                        {limittoolName(product.toolName)}
                        {product.isPromoted || product.isVerified ? (
                          <Image
                            src={"/verified.png"}
                            style={{
                              minHeight: "5px",
                              margin: "3px",
                              display: "inline",
                            }}
                            alt=""
                            width={20}
                            height={20}
                          />
                        ) : (
                          ""
                        )}
                      </h2>

                      <p className="product-slogan">{product.slogan}</p>
                    </div>
                  </div>
                </Link>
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
    </>
  );
};

export default BlogsPage;
