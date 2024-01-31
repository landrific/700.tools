"use client";
import React, { createContext, useState, useContext } from "react";
import themes from "./themes";
import axios from "axios";
import toast from "react-hot-toast";

import { redirect } from "next/navigation";
import { useRouter } from "next/navigation";
export const GlobalContext = createContext();
export const GlobalUpdateContext = createContext();

export const GlobalProvider = ({ children }) => {
 
const router = useRouter();

 
  const [selectedTheme, setSelectedTheme] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [modal, setModal] = useState(false);
  const [collapsed, setCollapsed] = useState(true);

  const [tools, settools] = useState([]);
  const [Ltools, setLtools] = useState([]);
  const [analytics, setAnalytics] = useState([]);

  const theme = themes[selectedTheme];

  const openModal = () => {
    
   redirect("/create");
  };

  const closeModal = () => {
    setModal(false);
  };

  const collapseMenu = () => {
    setCollapsed(!collapsed);
  };

  const alltools = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get("/api/tools");

      const sorted = res.data.sort((a, b) => {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });

      settools(sorted);

      
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
    router.refresh();
  };


  const listedtools = async () => {
    
    try {
      const res = await axios.get("/api/tools");

      const sorted = res.data;

      setLtools(sorted);

  
    } catch (error) {
      console.log(error);
    }
   
  };

  const getAnalytics = async () => {
    
    try {
      const res = await axios.get("/api/analytics");

      const sorted = res.data.sort((a, b) => {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });

      setAnalytics(sorted);

      
      
    } catch (error) {
      console.log(error);
    }
    
  };

  
  const updatetool = async (tool) => {
    try {
      const res = await axios.put(`/api/tools`, tool);

      
    } catch (error) {
      console.log(error);
      
    }
  };

  const completedtools = tools.filter((tool) => tool.isAccepted === true && tool.isRejected === false);
  const importanttools = tools.filter((tool) => tool.isRejected === true && tool.isAccepted === false);
  const incompletetools = tools.filter((tool) => tool.isAccepted === false && tool.isRejected === false);

//here

  return (
    <GlobalContext.Provider
      value={{
        theme,
        tools,
        Ltools,
        analytics,
        
        isLoading,
        completedtools,
        importanttools,
        incompletetools,
        updatetool,
        modal,
        openModal,
        closeModal,
        alltools,
        listedtools,
        getAnalytics,
        collapsed,
        collapseMenu,
      }}
    >
      <GlobalUpdateContext.Provider value={{}}>
        {children}
      </GlobalUpdateContext.Provider>
    </GlobalContext.Provider>
  );
};

export const useGlobalState = () => useContext(GlobalContext);
export const useGlobalUpdate = () => useContext(GlobalUpdateContext);
