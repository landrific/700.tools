import { Submit } from "./submit"
import { getServerSession } from 'next-auth'
import { authOptions } from "@/src/lib/auth";

export default async function Create () {
   

    return (
        <>
        <Submit />
        </>
    )
}