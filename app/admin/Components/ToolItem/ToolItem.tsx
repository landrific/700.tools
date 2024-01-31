"use client";
import { useGlobalState } from "@/app/admin/context/globalProvider";
import { edit, trash, view } from "@/app/utils/Icons";
import React from "react";
import styled from "styled-components";
import formatDate from "@/app/utils/formatDate";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Avatar,
  Button,
} from "@nextui-org/react";
import "./style.css";
import Link from "next/link";

import { usePathname, useRouter } from "next/navigation";
import { Eye, XCircle, CheckCircle } from "lucide-react";

interface Props {
  toolName: string;
  toolUrl: string;
  slogan: string;
  imageURL: string;
  description: string;
  twitter: string;
  paidTo: any;
  createdAt: any;
  isAccepted: boolean;
  isRejected: boolean;

  id: string;
}

function ToolItem({
  toolName,
  toolUrl,
  slogan,
  imageURL,
  twitter,
  paidTo,
  description,
  createdAt,
  isAccepted,
  isRejected,
  id,
}: Props) {
  const { theme, deleteTool, updateTool } = useGlobalState();
  const [isFollowed, setIsFollowed] = React.useState(false);
  const router = useRouter();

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

  const handleClick = (link: string) => {
    router.push("/review/" + link);
  };

  return (
    <Card
      className="max-w-[340px]"
      style={{ backgroundColor: "#2b2b2b", border: "1px dashed blue" }}
    >
      <CardHeader className="justify-between">
        <div className="flex gap-5">
          <Avatar isBordered radius="full" size="md" src={imageURL} />
          <div className="flex flex-col items-start justify-center gap-1">
            <h1 className="leading-none" style={{ color: "white" }}>
              {toolName}
            </h1>
            <Link href={"https://x.com/" + twitter}>
              <h5 className="tracking-tight text-small text-default-400">
                @{twitter}
              </h5>
            </Link>
          </div>
        </div>

        <div className={status}>{status}</div>
      </CardHeader>
      <CardBody className="px-3 py-0 text-small text-default-400">
        <p>{slogan ? slogan : "No Slogan"}</p>
      </CardBody>
      <CardFooter className="gap-3">
        <div className="flex gap-1">
          <p className="font-semibold text-default-400 text-small">
            {formatDate(createdAt)}
          </p>
        </div>
        <div className="flex gap-1">
          <Link target="_blank" href={"/review/" + toolUrl}>
            <Eye color="#fff" />
          </Link>

          <button
            className="reject"
            onClick={() => {
              const Tool = {
                id,
                toolUrl,

                isRejected: !isRejected,
              };

              updateTool(Tool);
            }}
          >
            <XCircle color="#ff0606" />
          </button>

          <button
            className="accept"
            onClick={() => {
              const Tool = {
                id,
                toolUrl,
                isAccepted: !isAccepted,
              };

              updateTool(Tool);
            }}
          >
            <CheckCircle color="#67b551" />
          </button>
        </div>
      </CardFooter>
    </Card>
  );
}

const ToolItemStyled = styled.div`
  padding: 1.2rem 1rem;
  border-radius: 1rem;
  background-color: ${(props) => props.theme.borderColor2};
  box-shadow: ${(props) => props.theme.shadow7};
  border: 2px solid ${(props) => props.theme.borderColor2};

  height: 16rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  .date {
    margin-top: auto;
  }

  > h1 {
    font-size: 1.5rem;
    font-weight: 600;
  }

  .Tool-footer {
    display: flex;
    align-items: center;
    gap: 1.2rem;

    button {
      border: none;
      outline: none;
      cursor: pointer;

      i {
        font-size: 1.4rem;
        color: ${(props) => props.theme.colorGrey2};
      }
    }

    .view {
      margin-left: auto;
    }

    .Accepted,
    .Pending {
      display: inline-block;
      padding: 0.4rem 1rem;
      background: ${(props) => props.theme.colorPending};
      border-radius: 30px;
    }

    .Rejected {
      display: inline-block;
      padding: 0.4rem 1rem;
      background: ${(props) => props.theme.colorDanger};
      border-radius: 30px;
    }

    .Accepted {
      background: ${(props) => props.theme.colorGreenDark} !important;
    }
  }
`;

export default ToolItem;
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
