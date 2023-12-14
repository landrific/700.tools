"use client";



export const TryIt = async () => {

    
        localStorage.setItem('date', 'Tom');
      
       const date = localStorage.getItem('date'); 
     
      
    

    return date;
}