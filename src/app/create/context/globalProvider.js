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

  const [tasks, setTasks] = useState([]);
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

  const allTasks = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get("/api/tasks");

      const sorted = res.data.sort((a, b) => {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });

      setTasks(sorted);

      
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
    router.refresh();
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

  
  const updateTask = async (task) => {
    try {
      const res = await axios.put(`/api/tasks`, task);

      
    } catch (error) {
      console.log(error);
      
    }
  };

  const completedTasks = tasks.filter((task) => task.isAccepted === true && task.isRejected === false);
  const importantTasks = tasks.filter((task) => task.isRejected === true && task.isAccepted === false);
  const incompleteTasks = tasks.filter((task) => task.isAccepted === false && task.isRejected === false);

//here

  return (
    <GlobalContext.Provider
      value={{
        theme,
        tasks,
        analytics,
        
        isLoading,
        completedTasks,
        importantTasks,
        incompleteTasks,
        updateTask,
        modal,
        openModal,
        closeModal,
        allTasks,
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
