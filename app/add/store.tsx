
import { cookies } from "next/headers";


export function store() {
    cookies().set("date", "2023");

    return ("")
}