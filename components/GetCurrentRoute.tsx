"use client"

import { usePathname } from "next/navigation"

//Used to get the current pathname/route name, used inside layout.tsx file
export default function GetCurrentRoute(){
    const pathName=usePathname();
    return <p>Current route: {pathName}</p>
}