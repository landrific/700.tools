"use client";
import { useGlobalState } from "@/app/admin/context/globalProvider";
import React from "react";
import styled from "styled-components";
import CreateContent from "../Modals/CreateContent";
import ToolItem from "../ToolItem/ToolItem";
import { add, plus, refresh } from "@/app/utils/Icons";
import Modal from "../Modals/Modal";
import Link from "next/link";

interface Props {
  title: string;

  Tools: any[];
}

function Tools({ title, Tools }: Props) {
  const { theme, isLoading, openModal, modal, allTools } = useGlobalState();

  return (
    <ToolStyled theme={theme}>
      {modal && <Modal content={<CreateContent />} />}
      <h1>{title}</h1>

      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css"
        integrity="sha512-4oVhXLCHlclxyR/XCwMIdzvnVImCbu5ZZCDGyOoAM84RMRX9IYrOGWDK8Li5qHnh0s1+KmqDEpJsDORWArVlhg=="
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />

      <div style={{ display: "flex", float: "right", marginTop: "-40px" }}>
        <button
          style={{ marginRight: "5px" }}
          className="btn-rounded"
          onClick={allTools}
        >
          {refresh}
        </button>
        <Link href="/create">
          {" "}
          <button className="btn-rounded" onClick={allTools}>
            {plus}
          </button>
        </Link>
      </div>

      <div className="grid Tools">
        {Tools.map((Tool) => (
          <ToolItem
            key={Tool.id}
            toolName={Tool.toolName}
            toolUrl={Tool.toolUrl}
            slogan={Tool.slogan}
            imageURL={Tool.imageURL}
            twitter={Tool.twitter}
            paidTo={Tool.paidTo}
            description={Tool.description}
            createdAt={Tool.createdAt}
            isAccepted={Tool.isAccepted}
            isRejected={Tool.isRejected}
            id={Tool.id}
          />
        ))}
        <Link href="/create">
          <button style={{ width: "100%" }} className="create-Tool">
            {add}
            Add New Tool
          </button>
        </Link>
      </div>
    </ToolStyled>
  );
}

const ToolStyled = styled.main`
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
    position: inherit;
    top: 0rem;
    right: 4rem;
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

  .Tools {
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

  .create-Tool {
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

export default Tools;
