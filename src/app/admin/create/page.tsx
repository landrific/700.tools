"use client";
import { useGlobalState } from "@/src/app/admin/context/globalProvider";
import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import styled from "styled-components";
import Button from "../Components/Button/Button";
import { add, plus } from "@/src/app/utils/Icons";

import {Checkbox} from "@nextui-org/react";
import {Switch} from "@nextui-org/react";


function CreateContent() {
 
  const [toolName, setToolName] = useState("");
  const [slogan, setSlogan] = useState("");
  const [description, setDescription] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [accepted, setaccepted] = useState(false);
  const [rejected, setrejected] = useState(false);

  const { theme, allTasks, closeModal } = useGlobalState();

  const [selected, setSelected] = useState(null);

  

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
      
      case "accepted":
        setaccepted(e.target.checked);
        break;
      case "rejected":
        setrejected(e.target.checked);
        break;
      default:
        break;
    }
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const task = {
      toolName,
      slogan,
      description,
      createdAt,
      accepted,
      rejected,
    };

    try {
      const res = await axios.post("/api/admin", task);

      if (res.data.error) {
        toast.error(res.data.error);
      }

      if (!res.data.error) {
        toast.success("Task created successfully.");
        allTasks();
        
      }
    } catch (error) {
      toast.error("Something went wrong.");
      console.log(error);
    }
  };

  return (
    <TaskStyled theme={theme}>
    <CreateContentStyled onSubmit={handleSubmit} theme={theme}>
      <h1>Add Tool</h1>
      <div className="input-control">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="toolName"
          value={toolName}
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
          name="slogan"
          onChange={handleChange("slogan")}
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
          rows={4}
          placeholder="e.g, Watch a video about Next.js Auth"
        ></textarea>
      </div>
      
      <div className="input-control toggler">

      <div className="flex gap-4">
      <Switch  value={accepted.toString()} onChange={handleChange("accepted")}
          type="checkbox"
          name="accepted"
          
          
          id="accepted" size="sm">Accepted</Switch>

<Switch  value={rejected.toString()}
          onChange={handleChange("rejected")}
          type="checkbox"
          name="rejected"
          
          
          
          id="rejected" size="sm">Rejected</Switch>

      </div>
     
 
        
      </div>
     
      <div className="flex justify-end submit-btn">
        <Button
          type="submit"
          name="Add Tool"
          icon={add}
          padding={"0.8rem 2rem"}
          borderRad={"0.8rem"}
          fw={"500"}
          fs={"1.2rem"}
          background={"rgb(0, 163, 255)"}
        />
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




