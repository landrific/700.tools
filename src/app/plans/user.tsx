import { getServerSession } from "next-auth";
import { authOptions } from "@/src/lib/auth";

export async function App() {

    const session = await getServerSession(authOptions);

    const user = session?.user || {};
    
   if (!session) {
    
   }
    return (
        <>
        ADMIN PAGE 
        </>
    )
}