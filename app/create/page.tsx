import { Submit } from "./submit"
import { getServerSession } from 'next-auth'
import { authOptions } from "@/lib/auth";

export default async function Create () {
   

    return (
        <>
        <Submit />
        </>
    )
}