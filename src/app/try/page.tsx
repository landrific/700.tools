
import { cookies } from "next/headers";
import axios from "axios";

export default async function Page() {
  
  const res = await axios.get("/api/admin");

  const data = res.data;
  return (
    <>
   
     hhh {data}
    </>
  );
}
