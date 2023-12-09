"use client";

import React from "react";
import "@/src/app/globals.css"
import prismadb from "@/src/lib/prisma";


export default async function Thanks() {
    const [searchTerm, setSearchTerm] = React.useState("");
    const [showFilters, setShowFilters] = React.useState(false);
    const [selectedFilter, setSelectedFilter] = React.useState('All');

    const user = await prismadb.users.findMany();


    return(
        <>
        <h1 style={{padding:'40px', font:'18px'}}>YASSINE, THANK YOU FOR YOUR ORDER!</h1>
        {selectedFilter}
        {user.map((item) => {

<p> {item.email} </p>
        })}
        </>
    )
}