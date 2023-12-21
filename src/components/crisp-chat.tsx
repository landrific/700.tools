"use client";

import { useEffect } from "react";
import { Crisp } from "crisp-sdk-web";

export const CrispChat = () => {
  useEffect(() => {
    
    Crisp.configure("93dbebd1-0d4d-4fc9-a232-77edcb93964d");
  }, []);

  return null;
};
