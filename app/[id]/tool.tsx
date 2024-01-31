"use client";

import { useGlobalState } from "@/app/create/context/globalProvider";
import ADS from "./ads";

import Link from "next/link";
import { Badge, Button, Chip } from "@nextui-org/react";
import {
  ArrowRightCircle,
  ChevronLeftCircle,
  ChevronRightCircle,
  ExternalLink,
} from "lucide-react";
import Error from "./404";
import Image from "next/image";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import React, { useState } from "react";
import { Card, Metric, Text } from "@tremor/react";

import { CardHeader, CardBody, CardFooter } from "@nextui-org/react";

interface Props {
  user: any;
  tool: any;
  ads: any;
}

interface Plan {
  name: string | null;
  price: string | null;
}

export default function ToolID({ tool, user, ads }: Props) {
  const [allplans, setAllPlans] = useState<Plan[]>(
    (tool.plans && JSON.parse(tool.plans)) || [{ name: "", price: "" }]
  );

  const { updatetool } = useGlobalState();

  const checkStatus = (tool: any) => {
    if (new Date(tool?.paidTo) < new Date()) {
      return "Expired";
    } else if (tool.isAccepted) {
      return "Accepted";
    } else if (tool.isRejected) {
      return "Rejected";
    } else {
      return "In Review";
    }
  };
  const getStatusBadgeStyle = (tool: any) => {
    const status = checkStatus(tool);

    return {
      backgroundColor: getStatusColor(status),
      fontWeight: "18px",
      width: "fit-content",
      color: "black",
      padding: "2px 15px 2px 15px",
      borderRadius: "50px",
    };
  };

  const toolUrl = tool?.toolUrl;

  return (
    <>
      {(tool && tool?.isAccepted) || (tool && tool?.Owner === user.email) ? (
        <div className="w-full">
          <div style={{ alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <Image
                src={tool.imageURL} // Replace with the actual path to your image
                alt={tool.toolName}
                width={90}
                height={80}
                style={{ width: "90px", height: "auto", borderRadius: "10%" }}
              />

              <div style={{ marginLeft: "12px" }}>
                <h1
                  className="product-title"
                  style={{ fontSize: "24px", display: "inline-block" }}
                >
                  <strong>{tool?.toolName} </strong>
                  {tool.isPromoted || tool.isVerified ? (
                    <Image
                      src={"/verified.png"}
                      style={{
                        minHeight: "5px",
                        margin: "1px",
                        display: "inline",
                      }}
                      alt=""
                      width={20}
                      height={20}
                    />
                  ) : (
                    ""
                  )}{" "}
                </h1>

                {/* Status */}
                {tool.Owner === user.email && (
                  <span style={getStatusBadgeStyle(tool)}>
                    {checkStatus(tool)}
                  </span>
                )}

                {tool?.twitter ? (
                  <div>
                    <Link
                      href={"https://x.com/" + tool?.twitter}
                      target="_blank"
                    >
                      <span>
                        <div style={{ display: "flex", alignItems: "center" }}>
                          <svg
                            className="fill-current"
                            height="12"
                            viewBox="0 0 1200 1227"
                            width="14"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"></path>
                          </svg>
                          <span style={{ marginLeft: "4px" }}>
                            @{tool.twitter}
                          </span>
                        </div>
                      </span>
                    </Link>
                  </div>
                ) : null}

                {/* Slogan in gray */}
                {tool?.slogan && <p style={{ color: "gray" }}>{tool.slogan}</p>}
              </div>
            </div>

            {/* Right side */}

            <div style={{ marginLeft: "auto", textAlign: "right" }}>
              {/* Button */}

              <Link
                href={"https://" + tool?.website + "/?ref=700.tools"}
                target="_blank"
              >
                <Button
                  onClick={() => {
                    const tool = { toolUrl };
                    updatetool(tool);
                  }}
                  variant="flat"
                  radius="full"
                  className="text-white shadow-lg bg-gradient-to-tr from-pink-500 to-blue-500"
                >
                  Visit {tool?.toolName} <ExternalLink size={18} />
                </Button>
              </Link>
            </div>
          </div>

          {/* Divider */}
          <div style={{ width: "100%", margin: "16px 0" }}>
            <hr />
          </div>

          {allplans.some((plan) => plan.name) ? (
            <>
              <div className="flex items-center justify-center">
                <ScrollArea className="border rounded-md w-96 whitespace-nowrap">
                  <div className="flex p-4 space-x-4 w-max">
                    {allplans.map((plan, index) =>
                      plan.name ? (
                        <figure
                          key={plan.name}
                          className="border rounded-md w-50 whitespace-nowrap shrink-0"
                        >
                          <div className="overflow-hidden rounded-md">
                            <Card
                              className="max-w-xs mx-auto"
                              decoration="top"
                              style={{ borderRadius: "20" }}
                              decorationColor="indigo"
                            >
                              <Text style={{ textTransform: "uppercase" }}>
                                {plan.name}
                              </Text>
                              <Metric>
                                $ {plan.name && plan.price ? plan.price : "0"}
                              </Metric>
                            </Card>
                          </div>
                        </figure>
                      ) : null
                    )}
                  </div>
                  <ScrollBar orientation="horizontal" />
                </ScrollArea>
              </div>
              <div style={{ width: "100%", margin: "16px 0" }}>
                <hr />
              </div>
            </>
          ) : null}

          {/* desc with "Previous" and "Next" links */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            {/* <Link href={"/" + url}><ChevronLeftCircle /></Link> */}

            {/* Top description */}

            <div
              style={{ paddingLeft: "5px", paddingRight: "5px" }}
              dangerouslySetInnerHTML={{ __html: tool.description || "" }}
            />
          </div>
          <br />
          {user.email === "digi.vcc@gmail.com" && <ADS ads={ads} />}
        </div>
      ) : (
        <Error />
      )}
    </>
  );
}

function getStatusColor(status: any) {
  switch (status) {
    case "Accepted":
      return "#8be54d";
    case "Rejected":
      return "red";
    case "In Review":
      return "orange";
    case "Expired":
      return "#b6b713";
    default:
      return "black"; // Default color for other statuses
  }
}
