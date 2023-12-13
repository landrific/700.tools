"use client";
import { useGlobalState } from "@/src/app/context/globalProvider";
import { edit, trash, view } from "@/src/app/utils/Icons";
import React from "react";
import styled from "styled-components";
import formatDate from "@/src/app/utils/formatDate";

interface Props {
  toolName: string;
  toolUrl: string;
  slogan: string;
  description: string;
  createdAt: Date;
  isAccepted: boolean;
  isRejected: boolean;
  id: string;
  paidTo: Date;
}

function TaskItem({ toolName, toolUrl, slogan, description, createdAt, isAccepted, isRejected, id }: Props) {
  const { theme, deleteTask, updateTask } = useGlobalState();

  let status = ''
  if (isAccepted && !isRejected) {
status = 'Accepted';
  } else if (!isAccepted && isRejected) {
    status = "Rejected";
  } else if (!isAccepted && !isRejected) {
    status = "Pending";
  }

 
  return (
    <TaskItemStyled theme={theme}>
      
      <h1>{toolName}</h1>
      <p>{slogan}</p>
      <p>{description}</p>
      <p className="date">{formatDate(createdAt)}</p>
      <div className="task-footer">
        
          <button
            className={status}
            
          >
            {status}
          </button>
       
        <button className="view">{view}</button>
        <button
          className="delete"
          onClick={() => {
            deleteTask(toolUrl);
          }}
        >
          {trash}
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
