"use client";
import { useGlobalState } from "@/app/tools/context/globalProvider";
import { edit, trash, view } from "@/app/utils/Icons";
import React from "react";
import styled from "styled-components";
import formatDate from "@/app/utils/formatDate";
import { View, XCircle, CheckCircle } from "lucide-react";
import Link from "next/link";

import { usePathname, useRouter } from "next/navigation";
import {Card, CardHeader, CardBody, CardFooter, Avatar, Button} from "@nextui-org/react";

interface Props {
  toolName: string;
  slogan: string;
  
  createdAt: Date;
  isAccepted: boolean;
  isRejected: boolean;
  id: string;
}

function TaskItem({ toolName, slogan, createdAt, isAccepted, isRejected, id }: Props) {
  const { theme, deleteTask, updateTask } = useGlobalState();
  const router = useRouter();
  const [isFollowed, setIsFollowed] = React.useState(false);
  

  let status = ''
  if (isAccepted && !isRejected) {
status = 'Accepted';
  } else if (!isAccepted && isRejected) {
    status = "Rejected";
  } else if (!isAccepted && !isRejected) {
    status = "Pending";
  }

  const handleClick = (link: string) => {
    router.push("/review/"+link);
  };

  return (
    <TaskItemStyled theme={theme}>
      
      <h1>{toolName}</h1>
      
      <p>{slogan}</p>
      
      <p className="date">{formatDate(createdAt)}</p>
      <div className="task-footer">
        
          <button
            className={status}
            
          >
            {status}
          </button>
       
          
             <button onClick={() => {
                handleClick(toolName);
              }} ><View /></button>
             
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
          <XCircle />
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
         
          <CheckCircle />
        </button>
      </div>
    </TaskItemStyled>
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
