"use client";
import { useGlobalState } from "@/app/context/globalProvider";
import { edit, trash, view } from "@/app/utils/Icons";
import React from "react";
import styled from "styled-components";
import formatDate from "@/app/utils/formatDate";
import {Card, CardHeader, CardBody, CardFooter, Avatar, Button} from "@nextui-org/react";

import Link from "next/link";
import data from "@/app/newsletter/data/data";
import { usePathname, useRouter } from "next/navigation";
import { Eye, XCircle, CheckCircle } from "lucide-react";
import { differenceInDays, parse } from 'date-fns';
import { Chip } from "@nextui-org/react";


interface Props {
  toolName: string;
  slogan: string;
  imageURL: string;
  description: string;
  twitter: string;
  createdAt: any;
  isPromoted: boolean;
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
    router.push("/review/"+link);
  };

  

  return (
    
   <>
              <Link className="card" key={id} href={`/${id}`}>
                <div className="product-card-wrapper">

                <div className="promoted-badge">
                {differenceInDays(new Date(), parse(createdAt, 'dd/MM/yyyy', new Date())) < 3 ? (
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

                  {isPromoted ? (
                    
                      <Chip size="sm" >Ad</Chip>
                    

                  ): null}

                  <div>
                  </div>


                  </div>



                  <div className="products">
                    <img
                      src={product.image}
                      alt={product.name}
                      height={80}
                      width={80}
                    />
                    <div className="card-content">
                      <h2 className="product-title">{product.name}</h2>
                      {product.twitter ? (
                        <div className="flex gap-4">
                          <Chip
                            variant="flat"

                            size="sm"
                          >

                            <Link href={"https://x.com/" + product.twitter} target="_blank" > @{product.twitter} </Link>
                          </Chip>

                        </div>

                      ) : null
                      }
                      <p className="product-slogan">{product.slogan}</p>





                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="no-items-found">

              <img src="/nop.png" height={320} width={320} />
            </div>
        
   </>
 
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
