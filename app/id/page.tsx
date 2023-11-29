"use client";
import { useGlobalState } from "@/app/context/globalProvider";
import axios from "axios";
import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import styled from "styled-components";

import { add, plus } from "@/app/utils/Icons";

import {Checkbox} from "@nextui-org/react";
import {Switch} from "@nextui-org/react";

import { Button } from "@nextui-org/react";
import { getServerSession } from 'next-auth'
import { authOptions } from "../api/auth/[...nextauth]/route";


function CreateContent() {


  const [toolName, setToolName] = useState("");
  const [slogan, setSlogan] = useState("");
  const [description, setDescription] = useState("");
  const [twitter, setTwitter] = useState("");
  const [Owner, setOwner] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [rejected, setRejected] = useState(false);

  const [isLOAD, setisLoad] = useState(false);

 
 


  const handleChange = (name: string) => (e: any) => {
    switch (name) {
      case "toolName":
        setToolName(e.target.value);
        break;
      case "slogan":
        setSlogan(e.target.value);
        break;
      case "description":
        setDescription(e.target.value);
        break;
        case "twitter":
        setTwitter(e.target.value);
        break;
      case "accepted":
        setAccepted(e.target.checked);
        break;
      case "rejected":
        setRejected(e.target.checked);
        break;
      default:
        break;
    }
  };

  const handleSubmit = async (e: any) => {
   setisLoad(true);
    e.preventDefault();

    const task = {
      toolName,
      slogan,
      description,
      Owner,
      twitter,
      accepted,
      rejected,
    };

    try {
      const res = await axios.post("/api/tasks", task);

      if (res.data.error) {
        toast.error(res.data.error);
        setisLoad(false);
      }

      if (!res.data.error) {
        toast.success("Task created successfully.");
        setisLoad(false);
      }
    } catch (error) {
      toast.error("Something went wrong.");
      setisLoad(false);
      console.log(error);
    }
  };

 

  

  return (
    <TaskStyled >
      <CreateContentStyled onSubmit={handleSubmit} >
     
      
        <h1>Add Tool</h1>
        
        <div className="input-control">
          <label htmlFor="toolName">Title</label>
          <input
            type="text"
            id="toolName"
            value={toolName}
            required
            name="toolName"
            onChange={handleChange("toolName")}
            placeholder="e.g, Watch a video from Fireship."
          />
        </div>
        <div className="input-control">
          <label htmlFor="slogan">Slogan</label>
          <input
            type="text"
            id="slogan"
            value={slogan}
            required
            name="slogan"
            onChange={handleChange("slogan")}
            placeholder="e.g, Watch a video from Fireship."
          />
        </div>

        <div className="input-control">
          <label htmlFor="slogan">TWITTER</label>
          <input
            type="text"
            id="twitter"
            value={twitter}
            
            name="twitter"
            onChange={handleChange("twitter")}
            placeholder="e.g, Watch a video from Fireship."
          />
        </div>


        <div className="input-control">
          <label htmlFor="description">Description</label>
          <textarea
            value={description}
            onChange={handleChange("description")}
            name="description"
            id="description"
            required
            rows={4}
            placeholder="e.g, Watch a video about Next.js Auth"
          ></textarea>
        </div>

        
        <div className="input-control toggler">
          <div className="flex gap-4">
            <Switch
              
              onChange={handleChange("accepted")}
              type="checkbox"
              name="accepted"
              id="accepted"
              size="sm"
            >
              Accepted
            </Switch>

            <Switch
              
              onChange={handleChange("rejected")}
              type="checkbox"
              name="rejected"
              id="rejected"
              size="sm"
            >
              Rejected
            </Switch>
          </div>
        </div>

        <div className="flex justify-end submit-btn">
        <Button
          type="submit"
          value="Add Tool"
          startContent={add}
          style={{padding:'0.8rem 2rem', borderRadius:'0.8rem', backgroundColor:'rgb(0, 163, 255)'}}
        
          isLoading={isLOAD}
          
        >Add Tool</Button>
        </div>
      </CreateContentStyled>
    </TaskStyled>
  );
}

const CreateContentStyled = styled.form`
  > h1 {
    font-size: clamp(1.2rem, 5vw, 1.6rem);
    font-weight: 600;
  }

  color: ${(props) => props.theme.colorGrey1};

  .input-control {
    position: relative;
    margin: 1.6rem 0;
    font-weight: 500;

    @media screen and (max-width: 450px) {
      margin: 1rem 0;
    }

    label {
      margin-bottom: 0.5rem;
      display: inline-block;
      font-size: clamp(0.9rem, 5vw, 1.2rem);

      span {
        color: ${(props) => props.theme.colorGrey3};
      }
    }

    input,
    textarea {
      width: 100%;
      padding: 1rem;

      resize: none;
      background-color: ${(props) => props.theme.colorGreyDark};
      color: ${(props) => props.theme.colorGrey2};
      border-radius: 0.5rem;
    }
  }

  .submit-btn button {
    transition: all 0.35s ease-in-out;

    @media screen and (max-width: 500px) {
      font-size: 0.9rem !rejected;
      padding: 0.6rem 1rem !rejected;

      i {
        font-size: 1.2rem !rejected;
        margin-right: 0.5rem !rejected;
      }
    }

    i {
      color: ${(props) => props.theme.colorGrey0};
    }

    &:hover {
      background: ${(props) => props.theme.colorPrimaryGreen} !rejected;
      color: ${(props) => props.theme.colorWhite} !rejected;
    }
  }

  .toggler {
    display: flex;
    align-items: center;
    justify-content: space-between;

    cursor: pointer;

    label {
      flex: 1;
    }

    input {
      width: initial;
    }
  }
`;



const TaskStyled = styled.main`
  position: relative;
  padding: 2rem;
  width: 100%;
  background-color: ${(props) => props.theme.colorBg2};
  border: 2px solid ${(props) => props.theme.borderColor2};
  border-radius: 1rem;
  height: 100%;

  overflow-y: auto;

  &::-webkit-scrollbar {
    width: 0.5rem;
  }

  .btn-rounded {
    position: fixed;
    top: 4.9rem;
    right: 5.1rem;
    width: 3rem;
    height: 3rem;
    border-radius: 50%;

    background-color: ${(props) => props.theme.colorBg};
    border: 2px solid ${(props) => props.theme.borderColor2};
    box-shadow: 0 3px 15px rgba(0, 0, 0, 0.3);
    color: ${(props) => props.theme.colorGrey2};
    font-size: 1.4rem;

    display: flex;
    align-items: center;
    justify-content: center;

    @media screen and (max-width: 768px) {
      top: 3rem;
      right: 3.5rem;
    }
  }

  .tasks {
    margin: 2rem 0;
  }

  > h1 {
    font-size: clamp(1.5rem, 2vw, 2rem);
    font-weight: 800;
    position: relative;

    &::after {
      content: "";
      position: absolute;
      bottom: -0.5rem;
      left: 0;
      width: 3rem;
      height: 0.2rem;
      background-color: ${(props) => props.theme.colorPrimaryGreen};
      border-radius: 0.5rem;
    }
  }

  .create-task {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;

    height: 16rem;
    color: ${(props) => props.theme.colorGrey2};
    font-weight: 600;
    cursor: pointer;
    border-radius: 1rem;
    border: 3px dashed ${(props) => props.theme.colorGrey5};
    transition: all 0.3s ease;

    i {
      font-size: 1.5rem;
      margin-right: 0.2rem;
    }

    &:hover {
      background-color: ${(props) => props.theme.colorGrey5};
      color: ${(props) => props.theme.colorGrey0};
    }
  }
`;



export default CreateContent;




