"use client";
import { useGlobalState } from "@/app/context/globalProvider";
import { edit, trash, view } from "@/app/utils/Icons";
import React from "react";
import styled from "styled-components";
import formatDate from "@/app/utils/formatDate";
import {Card, CardHeader, CardBody, CardFooter, Avatar, Button} from "@nextui-org/react";
import './style.css'
import Link from "next/link";
import data from "@/app/newsletter/data/data";
import { usePathname, useRouter } from "next/navigation";
import { Eye, XCircle, CheckCircle } from "lucide-react";


interface Props {
  toolName: string;
  slogan: string;
  imageURL: string;
  description: string;
  twitter: string;
  createdAt: any;
  isAccepted: boolean;
  isRejected: boolean;
  id: string;
}

function TaskItem({ toolName, slogan, imageURL, twitter, description, createdAt, isAccepted, isRejected, id }: Props) {
  const { theme, deleteTask, updateTask } = useGlobalState();
  const [isFollowed, setIsFollowed] = React.useState(false);
  const router = useRouter();


  let status = ''
  if (isAccepted && !isRejected) {
status = 'Accepted';
  } else if (!isAccepted && isRejected) {
    status = "Rejected";
  } else if (!isAccepted && !isRejected) {
    status = "Pending";
  }

  const handleClick = (link: string) => {
    router.push("/tools/review/"+link);
  };

  const dateObject = new Date(createdAt);

  // Extracting day, month, and year
  const day = dateObject.getDate().toString().padStart(2, '0');
  const month = (dateObject.getMonth() + 1).toString().padStart(2, '0'); // Months are zero-based
  const year = dateObject.getFullYear();

  const formattedDateString = `${day}/${month}/${year}`;

  return (
    
    <Card className="max-w-[340px]" style={{backgroundColor:'#2b2b2b', border:'1px dashed blue'}}>
    <CardHeader className="justify-between">
      <div className="flex gap-5">
        <Avatar isBordered radius="full" size="md" src={imageURL} />
        <div className="flex flex-col items-start justify-center gap-1">
          <h1 className="leading-none" style={{color: 'white'}}>{toolName}</h1>
          <Link href={"https://x.com/" + twitter} ><h5 className="tracking-tight text-small text-default-400">@{twitter}</h5></Link>
        </div>
      </div>
      
      <div
            className={status}
            
          >
            {status}
          </div>
    </CardHeader>
    <CardBody className="px-3 py-0 text-small text-default-400">
      <p>
        {slogan ? slogan : 'No Slogan'}
      </p>
      
    </CardBody>
    <CardFooter className="gap-3">
      <div className="flex gap-1">
        <p className="font-semibold text-default-400 text-small">{formattedDateString}</p>
        
      </div>
      <div className="flex gap-1">
      <button onClick={() => {
                handleClick(toolName);
              }} ><Eye color="#030028" /></button>
       
       <button
          className="reject"
          onClick={() => {
            const task = {
              id,
              toolName,
              isAccepted: false,
              isRejected: true,
            };

            updateTask(task);
          }}
        >
          <XCircle color="#ff0606" />
        </button>

        <button
          className="accept"
          onClick={() => {
            const task = {
              id,
              toolName,
              isAccepted: true,
              isRejected: false,
              
            };

            updateTask(task);
          }}
        >
         
          <CheckCircle color="#67b551" />
        </button>
        
      </div>
    </CardFooter>
  </Card>
 
  );
}

const TaskItemStyled = styled.div`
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

  .task-footer {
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

export default TaskItem;
