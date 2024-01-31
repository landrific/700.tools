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

  const [Tools, setTools] = useState([]);
  const [LTools, setLTools] = useState([]);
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

  const allTools = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get("/api/Tools");

      const sorted = res.data.sort((a, b) => {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });

      setTools(sorted);

      
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
    router.refresh();
  };


  const listedTools = async () => {
    
    try {
      const res = await axios.get("/api/Tools");

      const sorted = res.data;

      setLTools(sorted);

  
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

  
  const updateTool = async (Tool) => {
    try {
      const res = await axios.put(`/api/Tools`, Tool);

      console.log(res.data);
    } catch (error) {
      console.log(error);
      
    }
  };

  const completedTools = Tools.filter((Tool) => Tool.isAccepted === true && Tool.isRejected === false);
  const importantTools = Tools.filter((Tool) => Tool.isRejected === true && Tool.isAccepted === false);
  const incompleteTools = Tools.filter((Tool) => Tool.isAccepted === false && Tool.isRejected === false);

//here

  return (
    <GlobalContext.Provider
      value={{
        theme,
        Tools,
        LTools,
        analytics,
        
        isLoading,
        completedTools,
        importantTools,
        incompleteTools,
        
        modal,
        openModal,
        closeModal,
        allTools,
        updateTool,
        listedTools,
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
