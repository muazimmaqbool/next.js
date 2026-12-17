"use client"

import React, { useState } from 'react'

type User={
    id:number;
    name:string;
    username:string;
}
const FilterUsers = ({users}:{users:User[]}) => {
    const [searchTerm, setsearchTerm] = useState("");

    const filteredUsers=users.filter(user=>{
        return user.name.toLowerCase().includes(searchTerm.toLowerCase())
    })
  return (
    <div className='border border-sky-500 flex flex-col w-fit p-5 gap-5 items-center justify-center'>   
        <input type='text' placeholder='Search users...' value={searchTerm} onChange={(e)=>setsearchTerm(e.target.value)}/>
        <ul className="flex flex-col gap-4 w-fit">
                {filteredUsers.map((user:User)=>(
                    <li className="bg-gray-500" key={user.id}>{user.name}</li>
                ))}
            </ul>
    </div>
  )
}

export default FilterUsers