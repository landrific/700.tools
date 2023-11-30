"use client";

import { Settings } from "lucide-react";
import { useSearchParams, redirect } from 'next/navigation'
import {Spinner} from "@nextui-org/react";


const SettingsPage =  () => {
    const searchParams = useSearchParams()
 
    const order_id = searchParams?.get('id');

    // Remove the query string from both URL and history
    const newUrl = window.location.origin + window.location.pathname;
    window.history.replaceState({}, document.title, newUrl);

  return ( 
    <div className="w-full">
        
      succs
      {order_id}
      <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width:'100%', 
      }}
    ><Spinner size="lg" /></div>

     
    </div>
   );
}
 
export default SettingsPage;

